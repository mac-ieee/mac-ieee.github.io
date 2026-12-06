interface MarkdownDescriptionProps {
    children: string;
    className?: string;
}

// Descriptions support plain paragraphs and Markdown-style ordered and unordered lists.
export function MarkdownDescription({ children, className = "" }: MarkdownDescriptionProps) {
    const lines = children.trim().split(/\r?\n/);
    const blocks: { type: "paragraph" | "ul" | "ol"; lines: string[] }[] = [];

    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        const listMatch = trimmed.match(/^([-*+] |\d+[.)] )(.*)$/);
        const type = listMatch ? (/^\d/.test(trimmed) ? "ol" : "ul") : "paragraph";
        const content = listMatch ? listMatch[2] : trimmed;
        const previous = blocks.at(-1);
        if (previous?.type === type) previous.lines.push(content);
        else blocks.push({ type, lines: [content] });
    }

    return (
        <div className={`text-[#536471] leading-[1.7] text-[0.9375rem] ${className}`}>
            {blocks.map((block, index) => {
                if (block.type === "paragraph") {
                    return <p key={index} className={index > 0 ? "mt-3" : ""}>{block.lines.join(" ")}</p>;
                }
                const List = block.type === "ul" ? "ul" : "ol";
                return (
                    <List key={index} className={`my-3 space-y-1 pl-6 ${block.type === "ul" ? "list-disc" : "list-decimal"}`}>
                        {block.lines.map((line, itemIndex) => <li key={itemIndex}>{line}</li>)}
                    </List>
                );
            })}
        </div>
    );
}
