export function headingSlug(label) {
  return String(label)
    .toLocaleLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}
export function linkWiki(raw, course) {
  return String(raw || "").replace(/\[\[([^\]]+)\]\]/g, (original, text) => {
    const [title, anchor] = text.split("#");
    const doc = course?.documents?.find(
      (item) => item.title === title.trim() || item.id === title.trim(),
    )?.id;
    if (doc)
      return (
        "[" +
        text +
        "](#workspace-doc/" +
        doc +
        "/" +
        encodeURIComponent(anchor || "") +
        ")"
      );
    const external = course?.document_links?.[title.trim()];
    if (typeof external === "string" && /^https?:\/\//.test(external))
      return "[" + text + "](" + external + ")";
    return original;
  });
}