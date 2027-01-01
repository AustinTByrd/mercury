// @mercury 0.3.0
// Mercury Guardrails for ESLint. Rule text and severities live in ./rules.mjs.
// Docs: https://mercury-ui-rust.vercel.app/component/guardrails

import { plugin as shadcn } from "@shadcn/lint"

import { findPhrase } from "./phrases.mjs"
import { rules } from "./rules.mjs"

const messageFor = (id) => rules.find((rule) => rule.id === id).message

// ---------------------------------------------------------------------------
// Reading JSX
// ---------------------------------------------------------------------------

const CLASS_HELPERS = new Set(["cn", "cx", "clsx", "cva", "tv", "twMerge", "twJoin"])

/** `Card.Title` reads as `Title`, `Button` as `Button`. */
function elementName(element) {
  const { name } = element.openingElement
  if (name.type === "JSXMemberExpression") return name.property.name
  return name.type === "JSXIdentifier" ? name.name : ""
}

function attributeOf(element, name) {
  return element.openingElement.attributes.find(
    (attribute) =>
      attribute.type === "JSXAttribute" && attribute.name.name === name,
  )
}

/** The attribute's text when it is written in place, otherwise null. */
function staticText(node) {
  if (!node) return null
  if (node.type === "JSXExpressionContainer") return staticText(node.expression)
  if (node.type === "Literal") {
    return typeof node.value === "string" ? node.value : null
  }
  if (node.type === "TemplateLiteral" && node.expressions.length === 0) {
    return node.quasis[0].value.cooked
  }
  return null
}

/** Every string an expression can show, including both sides of a conditional. */
function shownTexts(node) {
  switch (node?.type) {
    case "JSXExpressionContainer":
      return shownTexts(node.expression)
    case "ConditionalExpression":
      return [...shownTexts(node.consequent), ...shownTexts(node.alternate)]
    case "LogicalExpression":
      return shownTexts(node.right)
    default: {
      const text = staticText(node)
      return text ? [{ node, text }] : []
    }
  }
}

/** True when the string sits in a className or a class helper call. */
function isClassString(node) {
  for (let child = node, parent = node.parent; parent; ) {
    if (parent.type === "JSXAttribute") {
      return /^class(Name)?$|ClassName$/.test(parent.name.name)
    }
    if (parent.type === "CallExpression") {
      if (CLASS_HELPERS.has(parent.callee.name)) return true
    } else if (parent.type === "BinaryExpression") {
      return false
    } else if (parent.type === "Property" && parent.key === child) {
      // clsx({ "w-4 h-4": active }) keys are classes. cva's own keys are not.
      if (child.type !== "Literal") return false
    } else if (/Statement$|Declaration$|^JSXElement$|Function/.test(parent.type)) {
      return false
    }
    child = parent
    parent = parent.parent
  }
  return false
}

function onClassStrings(check) {
  return {
    Literal(node) {
      if (typeof node.value === "string" && isClassString(node)) {
        check(node, node.value)
      }
    },
    TemplateElement(node) {
      if (isClassString(node)) check(node, node.value.cooked ?? "")
    },
  }
}

/** Splits `md:hover:!w-4` into its variants and its utility. */
function splitClass(className) {
  const at = className.search(/[^:]*$/)
  // A colon inside brackets is part of the variant, not the end of it.
  return [className.slice(0, at), className.slice(at)]
}

// ---------------------------------------------------------------------------
// Reading copy
// ---------------------------------------------------------------------------

const LABEL_PROPS = new Set([
  ..."label aria-label title placeholder heading subtitle".split(" "),
])
const TEXT_PROPS = new Set([...LABEL_PROPS, "description", "message", "tagline"])
const INLINE_ELEMENTS = new Set(["span", "strong", "em", "b", "i"])
const LABEL_ELEMENT =
  /^(button|a|label|h[1-6]|th|legend|summary)$|(Button|Title|Label|Item|Trigger|Submit|Action|Close|Link|Tab|Badge)$/
const ACTION_ELEMENT =
  /^(button|a)$|(Button|Item|Trigger|Submit|Action|Close|Link)$/

const tidy = (text) => text.replace(/\s+/g, " ").trim()

/** The element whose words these are, looking through inline wrappers. */
function owningElement(node) {
  let parent = node.parent
  while (parent) {
    if (parent.type === "JSXAttribute") return null
    if (parent.type === "JSXElement" && !INLINE_ELEMENTS.has(elementName(parent))) {
      return parent
    }
    parent = parent.parent
  }
  return null
}

/**
 * Calls check(node, text, site) for text people read: JSX text, label props,
 * toast messages, and the same names as keys, as in `{ title: "Team members" }`.
 */
function onCopy(check) {
  const fromChild = (node, raw) => {
    const text = tidy(raw)
    if (!text) return
    const element = owningElement(node)
    const name = element ? elementName(element) : ""
    check(node, text, {
      element,
      isLabel: LABEL_ELEMENT.test(name),
      isAction: ACTION_ELEMENT.test(name),
    })
  }

  return {
    JSXText(node) {
      fromChild(node, node.value)
    },
    "JSXElement > JSXExpressionContainer"(node) {
      for (const shown of shownTexts(node)) fromChild(shown.node, shown.text)
    },
    JSXAttribute(node) {
      const prop = node.name.name
      if (!TEXT_PROPS.has(prop)) return
      const element = node.parent.parent
      for (const shown of shownTexts(node.value)) {
        check(shown.node, tidy(shown.text), {
          element,
          prop,
          isLabel: LABEL_PROPS.has(prop),
          isAction: prop === "aria-label" && ACTION_ELEMENT.test(elementName(element)),
        })
      }
    },
    Property(node) {
      const key = node.key.name ?? node.key.value
      if (!TEXT_PROPS.has(key)) return
      const hasSibling = (pattern) =>
        node.parent.properties.some((other) => pattern.test(other.key?.name))
      const hasDescription = key === "title" && hasSibling(/^description$/)
      // Books, paintings, and films keep the capitals in their titles.
      const isWork = hasSibling(/^(author|artist|director|year|isbn)$/)
      for (const shown of shownTexts(node.value)) {
        check(shown.node, tidy(shown.text), {
          hasDescription,
          isWork,
          isLabel: LABEL_PROPS.has(key),
          isAction: false,
        })
      }
    },
    CallExpression(node) {
      const { callee } = node
      const isToast =
        callee.name === "toast" ||
        (callee.type === "MemberExpression" && callee.object.name === "toast")
      if (!isToast) return
      const [first, second] = node.arguments
      const options = [first, second].find(
        (argument) => argument?.type === "ObjectExpression",
      )
      const hasDescription = Boolean(
        options?.properties.some((property) => property.key?.name === "description"),
      )
      const text = tidy(staticText(first) ?? "")
      if (text) check(first, text, { hasDescription, isLabel: false, isAction: false })
    },
  }
}

// ---------------------------------------------------------------------------
// Convention rules
// ---------------------------------------------------------------------------

const ICON_PACKAGES = {
  heroicons: { label: "@heroicons/react", pattern: /^@heroicons\/react(\/|$)/ },
  lucide: { label: "lucide-react", pattern: /^lucide-react(\/|$)/ },
}
const KNOWN_ICON_PACKAGES =
  /^(@heroicons\/react|lucide-react|react-icons|react-feather|@radix-ui\/react-icons|@tabler\/icons-react|@phosphor-icons\/react|phosphor-react|@hugeicons\/[^/]+|@remixicon\/react|@fortawesome\/[^/]+|@mui\/icons-material|iconoir-react)(\/|$)/

const iconSet = {
  meta: {
    type: "suggestion",
    schema: [{ enum: Object.keys(ICON_PACKAGES) }],
    messages: { found: messageFor("mercury/icon-set") },
  },
  create(context) {
    const allowed = ICON_PACKAGES[context.options[0] ?? "heroicons"]
    return {
      ImportDeclaration(node) {
        const source = node.source.value
        if (!KNOWN_ICON_PACKAGES.test(source) || allowed.pattern.test(source)) return
        context.report({
          node: node.source,
          messageId: "found",
          data: { allowed: allowed.label, source },
        })
      },
    }
  },
}

const renderProp = {
  meta: {
    type: "problem",
    schema: [],
    messages: { found: messageFor("mercury/render-prop") },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name.name === "asChild") context.report({ node, messageId: "found" })
      },
    }
  },
}

const motionImport = {
  meta: {
    type: "suggestion",
    fixable: "code",
    schema: [],
    messages: { found: messageFor("mercury/motion-import") },
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        if (node.source.value !== "framer-motion") return
        context.report({
          node: node.source,
          messageId: "found",
          fix: (fixer) => fixer.replaceText(node.source, '"motion/react"'),
        })
      },
    }
  },
}

const gapSpacing = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/gap-spacing") },
  },
  create(context) {
    return onClassStrings((node, value) => {
      for (const className of value.split(/\s+/)) {
        // Negative space overlaps siblings on purpose, which gap cannot do.
        if (!/^!?space-[xy]-/.test(splitClass(className)[1])) continue
        context.report({ node, messageId: "found", data: { className } })
      }
    })
  },
}

// `w-screen` and `h-screen` are different lengths, and so are vw and vh.
const UNMATCHED_SIZE = /^(screen|[sld]?v[wh])$/

const sizeShorthand = {
  meta: {
    type: "suggestion",
    fixable: "code",
    schema: [],
    messages: { found: messageFor("mercury/size-shorthand") },
  },
  create(context) {
    return onClassStrings((node, value) => {
      const seen = new Map()
      for (const className of value.split(/\s+/)) {
        const [variants, utility] = splitClass(className)
        const match = /^(!?)([wh])-(.+)$/.exec(utility)
        if (!match || UNMATCHED_SIZE.test(match[3])) continue
        const [, important, axis, length] = match
        const key = `${variants}${important}|${length}`
        const other = seen.get(key)
        if (!other) {
          seen.set(key, { axis, className })
          continue
        }
        if (other.axis === axis) continue
        const replacement = `${variants}${important}size-${length}`
        context.report({
          node,
          messageId: "found",
          data: { first: other.className, second: className, replacement },
          fix(fixer) {
            const source = context.sourceCode.getText(node)
            const swapped = replaceClass(source, other.className, replacement)
            const fixed = swapped && replaceClass(swapped, className, "")
            return fixed ? fixer.replaceText(node, fixed) : null
          },
        })
      }
    })
  },
}

/** Swaps one whole class inside source text, or drops it with its space. */
function replaceClass(source, className, replacement) {
  const escaped = className.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const pattern = new RegExp(
    replacement
      ? `(?<![^\\s"'\`}])${escaped}(?![^\\s"'\`$])`
      : `\\s+${escaped}(?![^\\s"'\`$])|(?<![^\\s"'\`}])${escaped}\\s+`,
  )
  return pattern.test(source) ? source.replace(pattern, () => replacement) : null
}

const NAME_PROPS = ["aria-label", "aria-labelledby", "title"]

function hasName(element) {
  return element.openingElement.attributes.some(
    (attribute) =>
      // A spread may carry the name.
      attribute.type === "JSXSpreadAttribute" ||
      NAME_PROPS.includes(attribute.name.name),
  )
}

/** Whether rendered children could give the button a name. */
function mayHaveText(node) {
  switch (node?.type) {
    case "JSXText":
      return node.value.trim() !== ""
    case "JSXExpressionContainer":
      return mayHaveText(node.expression)
    case "JSXEmptyExpression":
    case undefined:
      return false
    case "ConditionalExpression":
      return mayHaveText(node.consequent) || mayHaveText(node.alternate)
    case "LogicalExpression":
      return mayHaveText(node.right)
    case "JSXFragment":
      return node.children.some(mayHaveText)
    case "JSXElement":
      return (
        Boolean(attributeOf(node, "aria-label") ?? attributeOf(node, "alt")) ||
        node.children.some(mayHaveText)
      )
    case "Literal":
      return node.value !== null && typeof node.value !== "boolean"
    default:
      // A variable or a call. Give it the benefit of the doubt.
      return true
  }
}

const isIcon = (node) =>
  node.type === "JSXElement" && /Icon$|^svg$/.test(elementName(node))

/** `<Close render={<Button />}>` puts the name and children on Close. */
function renderOwner(element) {
  const container = element.parent
  if (container?.type !== "JSXExpressionContainer") return null
  const attribute = container.parent
  return attribute.type === "JSXAttribute" && attribute.name.name === "render"
    ? attribute.parent.parent
    : null
}

const iconButtonName = {
  meta: {
    type: "problem",
    schema: [],
    messages: { found: messageFor("mercury/icon-button-name") },
  },
  create(context) {
    return {
      JSXElement(node) {
        if (!/^(Toggle)?Button$/.test(elementName(node))) return
        const size = staticText(attributeOf(node, "size")?.value) ?? ""
        const owner = renderOwner(node)
        const children = [...node.children, ...(owner?.children ?? [])].filter(
          (child) => child.type !== "JSXText" || child.value.trim() !== "",
        )
        const iconOnly =
          size.startsWith("icon") || (children.length > 0 && children.every(isIcon))
        if (!iconOnly) return
        if (hasName(node) || (owner && hasName(owner))) return
        if (children.some(mayHaveText)) return
        context.report({ node: node.openingElement, messageId: "found" })
      },
    }
  },
}

const FOCUSABLE = /^(a|button|input|select|textarea|label|summary|option|video|audio)$/

/** `onClick={(event) => event.stopPropagation()}` guards a click. It is not one. */
const onlyStopsClick = (context, attribute) =>
  /^\{\s*\(?\w+\)?\s*=>\s*\{?\s*\w+\.(stopPropagation|preventDefault)\(\);?\s*\}?\s*\}$/.test(
    context.sourceCode.getText(attribute.value),
  )

const keyboardClick = {
  meta: {
    type: "problem",
    schema: [],
    messages: { found: messageFor("mercury/keyboard-click") },
  },
  create(context) {
    return {
      JSXElement(node) {
        const element = elementName(node)
        const click = attributeOf(node, "onClick")
        if (!click || !/^[a-z]/.test(element) || FOCUSABLE.test(element)) return
        if (node.openingElement.name.type !== "JSXIdentifier") return
        if (onlyStopsClick(context, click)) return
        if (attributeOf(node, "tabIndex") && attributeOf(node, "onKeyDown")) return
        context.report({ node: node.openingElement, messageId: "found", data: { element } })
      },
    }
  },
}

const NATIVE_CALLS = {
  alert: "toast()",
  confirm: "Dialog",
}

const noNativeControls = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/no-native-controls") },
  },
  create(context) {
    const report = (node, control, replacement) =>
      context.report({ node, messageId: "found", data: { control, replacement } })

    return {
      JSXOpeningElement(node) {
        if (node.name.name === "select") report(node, "select", "Select or Combobox")
      },
      CallExpression(node) {
        const { callee } = node
        if (callee.type === "MemberExpression") {
          const { object, property } = callee
          if (object.name === "window" && Object.hasOwn(NATIVE_CALLS, property.name)) {
            report(node, property.name, NATIVE_CALLS[property.name])
          }
          return
        }
        if (!Object.hasOwn(NATIVE_CALLS, callee.name ?? "")) return
        // Skip an app's own confirm(), whether imported or passed in.
        let scope = context.sourceCode.getScope(node)
        while (scope) {
          if (scope.set.get(callee.name)?.defs.length) return
          scope = scope.upper
        }
        report(node, callee.name, NATIVE_CALLS[callee.name])
      },
    }
  },
}

// ---------------------------------------------------------------------------
// Design rules
// ---------------------------------------------------------------------------

/** An element's class names, read from the source so cn() and templates count. */
function classesOf(context, element) {
  const value = attributeOf(element, "className")?.value
  if (!value) return []
  return context.sourceCode.getText(value).split(/[\s"'`{},]+/).filter(Boolean)
}

const utilitiesOf = (context, element) =>
  classesOf(context, element).map((className) => splitClass(className)[1])

const isBlank = (node) =>
  (node.type === "JSXText" && node.value.trim() === "") ||
  (node.type === "JSXExpressionContainer" &&
    node.expression.type === "JSXEmptyExpression")

const contentOf = (element) => element.children.filter((child) => !isBlank(child))

/** The JSX attribute a node sits in, or null. */
function attributeAround(node) {
  let parent = node.parent
  while (parent && parent.type !== "JSXAttribute") {
    if (parent.type === "JSXElement") return null
    parent = parent.parent
  }
  return parent
}

const isStyle = (node) => attributeAround(node)?.name.name === "style"

const FIXED_COLOR = /#[\da-f]{3,8}\b|\b(?:rgb|hsl|hwb|lab|lch|oklab|oklch)a?\(/i
const COLOR_CLASS =
  /^!?(?:bg|text|border(?:-[xytrbl])?|fill|stroke|from|via|to|ring|outline|decoration|divide|accent|caret)-(?:\[(?:color:)?(?:#|(?:rgb|hsl|hwb|lab|lch|oklab|oklch)a?\()|(?:white|black)$)/i
const COLOR_PROPS =
  /^(fill|stroke|color|stopColor|floodColor|lightingColor|(background|border|accent|caret)Color)$/

const semanticColors = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/semantic-colors") },
  },
  create(context) {
    const report = (node, color) =>
      context.report({ node, messageId: "found", data: { color } })
    const classes = onClassStrings((node, value) => {
      for (const className of value.split(/\s+/)) {
        if (COLOR_CLASS.test(splitClass(className)[1])) report(node, className)
      }
    })
    return {
      ...classes,
      JSXAttribute(node) {
        if (!COLOR_PROPS.test(node.name.name)) return
        for (const { node: value, text } of shownTexts(node.value)) {
          if (FIXED_COLOR.test(text) && !text.startsWith("url(")) report(value, text)
        }
      },
      Property(node) {
        if (!isStyle(node)) return
        for (const { node: value, text } of shownTexts(node.value)) {
          if (FIXED_COLOR.test(text) && !text.startsWith("url(")) report(value, text)
        }
      },
    }
  },
}

// Sizes, alignment, and wrapping also start with `text-`.
const NOT_A_COLOR =
  /^text-(xs|sm|base|lg|\d?xl|left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip|inherit|current|muted-foreground|\[[\d.]+(px|r?em)\]|\(length:.+)(\/.+)?$/

const noEmphasis = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/no-emphasis") },
  },
  create(context) {
    const report = (node, what) =>
      context.report({ node, messageId: "found", data: { what } })
    return {
      ...onClassStrings((node, value) => {
        for (const className of value.split(/\s+/)) {
          const utility = splitClass(className)[1]
          if (utility === "italic") report(node, `"${className}"`)
          if (utility === "bg-clip-text") report(node, "the gradient text")
        }
      }),
      Property(node) {
        if (node.key.name === "fontStyle" && staticText(node.value) === "italic" && isStyle(node)) {
          report(node, "the italics")
        }
      },
      JSXElement(node) {
        const name = elementName(node)
        // <i className="icon" /> is an icon font.
        if (/^(em|i)$/.test(name) && node.children.some(mayHaveText)) {
          report(node.openingElement, `<${name}>`)
          return
        }
        if (name !== "span" && name !== "mark") return
        // A colored word is a span with more of the sentence around it.
        const inSentence = node.parent.children?.some(
          (child) => child.type === "JSXText" && /\p{L}/u.test(child.value),
        )
        const isWord = node.children.some(
          (child) => child.type !== "JSXText" ? mayHaveText(child) : /\p{L}/u.test(child.value),
        )
        if (!inSentence || !isWord) return
        const color = utilitiesOf(context, node).find(
          (utility) => /^text-/.test(utility) && !NOT_A_COLOR.test(utility),
        )
        if (color) report(node.openingElement, `the color "${color}"`)
      },
    }
  },
}

const HEAVY = /^font-(semibold|bold|extrabold|black|\[[6-9]\d\d\])$/

const noBold = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/no-bold") },
  },
  create(context) {
    const report = (node, what) =>
      context.report({ node, messageId: "found", data: { what } })
    return {
      ...onClassStrings((node, value) => {
        for (const className of value.split(/\s+/)) {
          if (HEAVY.test(splitClass(className)[1])) report(node, `"${className}"`)
        }
      }),
      Property(node) {
        if (node.key.name !== "fontWeight" || !isStyle(node)) return
        const weight = node.value.value
        if (/^bold/.test(weight) || Number(weight) >= 600) report(node, "the bold weight")
      },
      JSXOpeningElement(node) {
        if (/^(strong|b)$/.test(node.name.name)) report(node, `<${node.name.name}>`)
      },
    }
  },
}

const noAllCaps = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/no-all-caps") },
  },
  create(context) {
    const report = (node, what) =>
      context.report({ node, messageId: "found", data: { what } })
    return {
      ...onClassStrings((node, value) => {
        for (const className of value.split(/\s+/)) {
          if (splitClass(className)[1] === "uppercase") report(node, `"${className}"`)
        }
      }),
      Property(node) {
        if (
          node.key.name === "textTransform" &&
          staticText(node.value) === "uppercase" &&
          isStyle(node)
        ) {
          report(node, "the uppercase transform")
        }
      },
    }
  },
}

const SMALL_LABEL = /^(text-(xs|sm|\[.+\])|uppercase|tracking-(wide|wider|widest|\[.+\])|rounded-full)$/

const noEyebrow = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/no-eyebrow") },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (/^(eyebrow|kicker|overline)$/.test(node.name.name)) {
          context.report({ node, messageId: "found", data: { text: node.name.name } })
        }
      },
      JSXElement(node) {
        const name = elementName(node)
        if (!/^(p|span|div|small|Badge)$/.test(name)) return
        const siblings = (node.parent.children ?? []).filter((child) => !isBlank(child))
        const next = siblings[siblings.indexOf(node) + 1]
        // A Badge on a card title is often a real status, so it only counts higher up.
        const heading = name === "Badge" ? /^h[12]$/ : /^h[1-3]$|Title$/
        if (next?.type !== "JSXElement" || !heading.test(elementName(next))) return
        // Written in place and short. A date or an author arrives as a variable.
        const texts = contentOf(node).filter((child) => child.type !== "JSXElement")
        if (texts.length !== 1) return
        const text = tidy(texts[0].type === "JSXText" ? texts[0].value : (staticText(texts[0]) ?? ""))
        if (!text || text.split(" ").length > 5 || /[.!?]$/.test(text)) return
        const isSmall =
          name === "Badge" ||
          name === "small" ||
          utilitiesOf(context, node).some((utility) => SMALL_LABEL.test(utility))
        if (isSmall) {
          context.report({ node: node.openingElement, messageId: "found", data: { text } })
        }
      },
    }
  },
}

const PLAIN_BOX = /^(div|span|p|figure|Elevated)$/

const noBoxedIcons = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/no-boxed-icons") },
  },
  create(context) {
    // <PlusIcon />, <feature.icon />, <Icon />, and {icon}
    const drawsIcon = (node) =>
      (node.type === "JSXElement" && /icon$|^svg$/i.test(elementName(node))) ||
      (node.type === "JSXExpressionContainer" &&
        /icon$/i.test(node.expression.name ?? node.expression.property?.name ?? ""))
    return {
      JSXElement(node) {
        if (!PLAIN_BOX.test(elementName(node)) || attributeOf(node, "onClick")) return
        const content = contentOf(node)
        if (content.length !== 1 || !drawsIcon(content[0])) return
        const utilities = utilitiesOf(context, node)
        const isRound = utilities.some((utility) => /^rounded(-(?!none)|$)/.test(utility))
        const isFilled =
          elementName(node) === "Elevated" ||
          utilities.some((utility) => /^(bg-(?!transparent)|border|ring|shadow)/.test(utility))
        if (isRound && isFilled) {
          context.report({ node: node.openingElement, messageId: "found" })
        }
      },
    }
  },
}

const noDecorativePills = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/no-decorative-pills") },
  },
  create(context) {
    return {
      JSXElement(node) {
        if (!PLAIN_BOX.test(elementName(node)) || attributeOf(node, "onClick")) return
        const utilities = utilitiesOf(context, node)
        const isPill =
          utilities.includes("rounded-full") &&
          utilities.some((utility) => /^px?-(?!0$|px$)/.test(utility))
        // Its own words, or an icon and words. A toolbar holds other elements.
        const holdsText = contentOf(node).every(
          (child) => child.type !== "JSXElement" || isIcon(child) || elementName(child) === "span",
        )
        if (isPill && holdsText && node.children.some(mayHaveText)) {
          context.report({ node: node.openingElement, messageId: "found" })
        }
      },
    }
  },
}

const floatingShadows = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/floating-shadows") },
  },
  create(context) {
    return onClassStrings((node, value) => {
      // Something positioned over the page does float.
      const around = attributeAround(node)
      const all = around ? context.sourceCode.getText(around) : value
      if (/(?<![\w-])(fixed|absolute|sticky)(?![\w-])/.test(all)) return
      for (const className of value.split(/\s+/)) {
        const utility = splitClass(className)[1]
        if (!/^!?(drop-)?shadow(-(?!none$)|$)/.test(utility)) continue
        context.report({ node, messageId: "found", data: { className } })
      }
    })
  },
}

const TOO_SLOW = 300

/** Milliseconds in `duration-500`, `duration-[0.5s]`, or the considered token. */
function classDuration(utility) {
  const match = /^!?duration-(?:(\d+)|\[([\d.]+)(ms|s)\])$/.exec(utility)
  if (match) return Number(match[1] ?? match[2]) * (match[3] === "s" ? 1000 : 1)
  return /^!?duration-.*--duration-considered/.test(utility) ? 480 : 0
}

/** Whether a duration belongs to Motion (seconds) or element.animate (ms). */
function motionUnit(node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (parent.type === "JSXAttribute") {
      return /^(transition|animate|initial|exit|variants|while\w+)$/.test(parent.name.name)
        ? 1000
        : 0
    }
    if (parent.type === "Property" && parent.key.name === "transition") return 1000
    if (parent.type === "CallExpression") {
      if (parent.callee.name === "animate") return 1000
      return parent.callee.property?.name === "animate" ? 1 : 0
    }
  }
  return 0
}

const shortMotion = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/short-motion") },
  },
  create(context) {
    const report = (node, found) =>
      context.report({ node, messageId: "found", data: { found } })
    return {
      ...onClassStrings((node, value) => {
        for (const className of value.split(/\s+/)) {
          if (classDuration(splitClass(className)[1]) >= TOO_SLOW) report(node, `"${className}"`)
        }
      }),
      Property(node) {
        const name = node.key.name
        if (/^(transition|animation)(Duration)?$/.test(name) && isStyle(node)) {
          const text = staticText(node.value) ?? ""
          // A loop, such as a spinner, has no end to wait for.
          if (text.includes("infinite")) return
          const [slow] = [...text.matchAll(/(?<![\w.-])([\d.]+)(ms|s)\b/g)].filter(
            ([, amount, unit]) => amount * (unit === "s" ? 1000 : 1) >= TOO_SLOW,
          )
          if (slow) report(node.value, `"${slow[0]}"`)
          return
        }
        if (!/^(duration|visualDuration)$/.test(name)) return
        if (typeof node.value.value !== "number") return
        if (node.parent.properties.some((other) => /^(repeat|iterations)$/.test(other.key?.name))) return
        if (node.value.value * motionUnit(node) >= TOO_SLOW) {
          report(node, `"${context.sourceCode.getText(node)}"`)
        }
      },
    }
  },
}

const PHONE = 390

const fitsMobile = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/fits-mobile") },
  },
  create(context) {
    return onClassStrings((node, value) => {
      if (/(^|\s)max-w-/.test(value)) return
      for (const className of value.split(/\s+/)) {
        // `md:w-[640px]` already waits for a wider screen, so only bare classes count.
        const match = /^w-(?:(\d+)|\[([\d.]+)(px|rem)\])$/.exec(className)
        if (!match) continue
        const width = match[1] ? match[1] * 4 : match[2] * (match[3] === "rem" ? 16 : 1)
        if (width <= PHONE) continue
        context.report({
          node,
          messageId: "found",
          data: { className, replacement: `w-full max-${className}` },
        })
      }
    })
  },
}

// ---------------------------------------------------------------------------
// Copy rules
// ---------------------------------------------------------------------------

const SMALL_WORDS = new Set(
  "a an and as at by da de for from in into of on or per the to van via vs with".split(" "),
)

/** Names that keep their capital in a label. Extend with mercury({ names }). */
const KNOWN_NAMES = [
  ..."Mercury Amazon Android Apple Chrome Discord Dropbox Facebook Figma Firefox Gmail Google Instagram Jira Linear Mac Microsoft Notion Outlook Safari Slack Spotify Stripe Teams Tailwind Twitter Vercel Windows Zoom".split(" "),
  ..."Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split(" "),
  ..."January February March April May June July August September October November December".split(" "),
  ..."Arabic Chinese Dutch English French German Hindi Italian Japanese Korean Portuguese Russian Spanish".split(" "),
  ..."Enter Escape Shift Tab Space".split(" "),
]

const isCapitalized = (word) => /^\p{Lu}[\p{Ll}’']+$/u.test(word)
const isShouted = (word) => /^\p{Lu}{4,}$/u.test(word)

/** The sentence-case version, or null when the label is already fine. */
function toSentenceCase(text, names, isLabel) {
  const known = new Set(names.flatMap((name) => name.split(/\s+/)))
  const tokens = text.split(" ")
  const words = tokens.map((token) => token.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, ""))
  // The first word may follow an emoji or a number.
  const first = words.findIndex(Boolean)
  const startsSentence = (index) =>
    index === first || /[.!?:]["”’)]*$|^[–—·/|]$/.test(tokens[index - 1])

  if (words.filter(Boolean).length > 1 && words.filter(Boolean).every(isShouted)) {
    const lower = text.toLowerCase()
    return lower.charAt(0).toUpperCase() + lower.slice(1)
  }

  // Every word that could be lowercase has to be capitalized, so
  // "Press Enter to send" and "Ask Ada about it" pass.
  const candidates = words
    .map((word, index) => ({ word, index }))
    .filter(
      ({ word, index }) =>
        word && !startsSentence(index) && !SMALL_WORDS.has(word) && !known.has(word.replace(/[’']s$/u, "")),
    )
  // Outside a label, one or two capitals are usually a name.
  if (candidates.length < (isLabel ? 1 : 3)) return null
  if (!candidates.every(({ word }) => isCapitalized(word))) return null

  const lowered = new Set(candidates.map(({ index }) => index))
  return tokens
    .map((token, index) => (lowered.has(index) ? token.toLowerCase() : token))
    .join(" ")
}

const sentenceCase = {
  meta: {
    type: "suggestion",
    schema: [{ type: "array", items: { type: "string" } }],
    messages: { found: messageFor("mercury/sentence-case") },
  },
  create(context) {
    const names = [...KNOWN_NAMES, ...(context.options[0] ?? [])]
    return onCopy((node, text, site) => {
      if (site.isWork) return
      const suggestion = toSentenceCase(text, names, site.isLabel)
      if (suggestion) {
        context.report({ node, messageId: "found", data: { text, suggestion } })
      }
    })
  },
}

const VAGUE_ACTION = /^(click here|here|submit|ok|okay)$/i

const nameTheAction = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/name-the-action") },
  },
  create(context) {
    return onCopy((node, text, site) => {
      if (!site.isAction) return
      if (!VAGUE_ACTION.test(text.replace(/[.!…→›]+$/u, "").trim())) return
      // "Submit {count} answers" arrives in pieces, so check it stands alone.
      const siblings = site.prop ? [] : (site.element?.children ?? [])
      if (siblings.filter(mayHaveText).length > 1) return
      context.report({ node, messageId: "found", data: { text } })
    })
  },
}

const COY_ERROR = /^(oops|whoops|uh[- ]oh)\b/i
const BARE_ERROR =
  /^(something went wrong|an? (unknown |unexpected )?error (has )?occurred|unknown error)([.!,]? (please )?try again( later)?)?[.!]?$/i

const usefulErrors = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/useful-errors") },
  },
  create(context) {
    return onCopy((node, text, site) => {
      // A description next to the title can carry the detail.
      const explained =
        site.hasDescription ||
        (site.prop === "title" && attributeOf(site.element, "description"))
      if (COY_ERROR.test(text) || (BARE_ERROR.test(text) && !explained)) {
        context.report({ node, messageId: "found", data: { text } })
      }
    })
  },
}

const noSlop = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/no-slop") },
  },
  create(context) {
    return onCopy((node, text) => {
      const found = findPhrase(text)
      if (found) context.report({ node, messageId: "found", data: found })
    })
  },
}

// Emoji_Presentation leaves out ✓, ↗, ©, and digits, which draw as text.
const EMOJI = String.raw`(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F)[\p{Emoji_Modifier}\u200D\uFE0F\p{Extended_Pictographic}]*`
const ONLY_EMOJI = new RegExp(`^(${EMOJI})$`, "u")
const EDGE_EMOJI = new RegExp(`^(${EMOJI})|(${EMOJI})$`, "u")

const noEmojiIcons = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { found: messageFor("mercury/no-emoji-icons") },
  },
  create(context) {
    const report = (node, match) =>
      match &&
      context.report({
        node,
        messageId: "found",
        data: { emoji: match[1] ?? match[2] },
      })
    const copy = onCopy((node, text, site) =>
      report(node, (site.isLabel ? EDGE_EMOJI : ONLY_EMOJI).exec(text)),
    )
    return {
      ...copy,
      JSXAttribute(node) {
        if (node.name.name === "icon") {
          report(node, ONLY_EMOJI.exec(staticText(node.value) ?? ""))
        } else {
          copy.JSXAttribute(node)
        }
      },
    }
  },
}

export const plugin = {
  meta: { name: "mercury", version: "0.3.0" },
  rules: {
    "semantic-colors": semanticColors,
    "no-emphasis": noEmphasis,
    "no-bold": noBold,
    "no-all-caps": noAllCaps,
    "no-eyebrow": noEyebrow,
    "no-boxed-icons": noBoxedIcons,
    "no-decorative-pills": noDecorativePills,
    "floating-shadows": floatingShadows,
    "short-motion": shortMotion,
    "fits-mobile": fitsMobile,
    "icon-set": iconSet,
    "render-prop": renderProp,
    "motion-import": motionImport,
    "gap-spacing": gapSpacing,
    "size-shorthand": sizeShorthand,
    "icon-button-name": iconButtonName,
    "keyboard-click": keyboardClick,
    "no-native-controls": noNativeControls,
    "sentence-case": sentenceCase,
    "name-the-action": nameTheAction,
    "useful-errors": usefulErrors,
    "no-slop": noSlop,
    "no-emoji-icons": noEmojiIcons,
  },
}

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

// `rounded-concentric` is Mercury's nested radius, so a page may set it.
const PLACEMENT = ["layout", "rounded-concentric"]

// Sizes and positions fit their content, so a one-off value is fine. Margin is
// left out: @shadcn/lint files it under "layout", but it belongs on the scale.
const ONE_OFF_VALUES = [
  ..."w h size min-w max-w min-h max-h basis aspect columns".split(" "),
  ..."flex grid-cols grid-rows auto-cols auto-rows col row".split(" "),
  ..."inset inset-x inset-y top right bottom left start end".split(" "),
  ..."translate translate-x translate-y origin object z order".split(" "),
].flatMap((name) => [`${name}-*`, `-${name}-*`])

const RESTYLE_CONTRACTS = [
  {
    pattern: "(Content|Header|Footer|Panel)$",
    allow: [...PLACEMENT, "spacing"],
  },
  {
    pattern: "(Title|Description)$",
    allow: [...PLACEMENT, "truncate", "line-clamp-*", "text-pretty", "text-balance"],
  },
  {
    pattern: "^(Image|LightboxTrigger|SkeletonBox)$",
    allow: [...PLACEMENT, "rounded-*"],
  },
]

/** Mercury files that install outside components/ui. */
export const libFiles = [
  "breakpoints.ts",
  "chart-palette.ts",
  "concentric-radius.ts",
  "drag-handle.tsx",
  "elevated.tsx",
  "fluid-hover.tsx",
  "focus-context.tsx",
  "font-weight.ts",
  "motion.ts",
  "omit.ts",
  "prose-justify.tsx",
  "scroll-fade.tsx",
  "shape-context.tsx",
  "size-context.tsx",
  "smooth-corners.tsx",
  "sound.tsx",
  "springs.ts",
  "surface-classes.ts",
  "surface-context.tsx",
  "theme-mode.tsx",
  "theme.ts",
  "typography.ts",
]

const INSTALLED_SOURCE = [
  "**/components/ui/**",
  "**/components/mercury-provider.tsx",
  ...libFiles.map((file) => `**/lib/${file}`),
]

/** Design rules that hold inside a component too. */
const KEPT_IN_SOURCE = new Set(["shadcn/no-raw-colors", "shadcn/no-unknown-classes"])

/**
 * Rules from other plugins that Mercury's source does not follow, or did not in
 * versions an app may still have. Fixing them in an app would fork the
 * component, so they are off for installed files.
 */
export const sourceExemptions = [
  "@next/next/no-img-element",
  "jsx-a11y/alt-text",
  "react-hooks/exhaustive-deps",
  "react-hooks/immutability",
  "react-hooks/incompatible-library",
  "react-hooks/preserve-manual-memoization",
  "react-hooks/refs",
  "react-hooks/set-state-in-effect",
]

/**
 * Mercury Guardrails as an ESLint flat config. Spread it last, after a config
 * that sets up JSX and TypeScript parsing.
 *
 * @param {object} [options]
 * @param {"heroicons" | "lucide"} [options.icons] The icon set the app uses.
 * @param {string[]} [options.names] Product and people names that keep their capitals in labels.
 * @param {string[]} [options.source] Globs for component source, which may style itself.
 * @returns {import("eslint").Linter.Config[]}
 */
export function mercury({
  icons = "heroicons",
  names = [],
  source = INSTALLED_SOURCE,
} = {}) {
  const options = {
    "shadcn/no-raw-colors": { message: messageFor("shadcn/no-raw-colors") },
    "shadcn/no-arbitrary-values": {
      // The rest are not off the scale: transition lists name properties, safe
      // areas come from the device, and inherit and variables pass a value on.
      allow: [
        ...ONE_OFF_VALUES,
        "transition-*",
        "*env(safe-area-*",
        "*-[inherit]",
        "[--*",
        // mercury/semantic-colors reports these, and names a token.
        ...["#", "rgb", "hsl", "hwb", "lab", "lch", "oklab", "oklch"].map(
          (color) => `*-[${color}*`,
        ),
      ],
      message: messageFor("shadcn/no-arbitrary-values"),
    },
    "shadcn/no-restyle": {
      allow: PLACEMENT,
      contracts: RESTYLE_CONTRACTS,
      message: messageFor("shadcn/no-restyle"),
    },
    "shadcn/no-unknown-classes": {
      message: messageFor("shadcn/no-unknown-classes"),
    },
    "mercury/icon-set": icons,
    "mercury/sentence-case": names,
  }

  return [
    {
      name: "mercury/guardrails",
      files: ["**/*.{js,jsx,ts,tsx}"],
      plugins: { shadcn, mercury: plugin },
      rules: Object.fromEntries(
        rules.map(({ id, severity }) => [
          id,
          id in options ? [severity, options[id]] : severity,
        ]),
      ),
    },
    {
      name: "mercury/component-source",
      files: source,
      rules: {
        // A component decides its own look. Pages use it as it comes.
        ...Object.fromEntries(
          rules
            .filter(({ id, group }) => group === "design" && !KEPT_IN_SOURCE.has(id))
            .map(({ id }) => [id, "off"]),
        ),
        // shadcn's own spinner, and others an app already had, use Lucide.
        "mercury/icon-set": "off",
        // Switch and Slider widen the click area around a control Tab does reach.
        "mercury/keyboard-click": "off",
        ...Object.fromEntries(sourceExemptions.map((id) => [id, "off"])),
      },
    },
  ]
}
