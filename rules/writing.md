# Writing and languages

**English** · [Português](writing.pt-BR.md)

**In one sentence:** Short sentences, verbs on buttons, six languages.

- **Direct, speaking to the person.** Short sentences, no exclamation marks and no emoji.
- **Sentence case** in titles, buttons and labels, in all six languages.
- **A button is a verb,** with its object when in doubt: "Save", "Delete project", "Not now".
- **A confirmation says what happened and what comes next.** "Copied." "Saved to Projects."
- **An error says what happened and how to get out.** "No connection. Your changes will be sent when it is back."
- **An empty state is one sentence and one action.**
- **A count always has its unit:** "4 files", not "4". Numbers and dates go through `Intl`, in the current language.
- **A whole sentence per key,** with plurals through `count`. Never build a sentence from pieces.
- **Text grows by up to 40% in translation.** Buttons have no fixed width. Check in German.
- **Text direction:** use `margin-inline-start` and `text-align: start`, never `left` and `right`.

The components already come in Portuguese, English, Spanish, French, German and Italian. A product adds its own text with `addMessages`: see [`docs/nextjs.md`](../docs/nextjs.md#2-product-text-and-language).

---

[Blipen UI](../README.md) · Previous: [Icons](icons.md) · Next: [Components](components.md)
