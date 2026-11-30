export default function Pill({ text }: { text: string }) {
    return (
        <span className="bg-dusty-periwinkle px-2 py-1 rounded-full text-sm">
            {text}
        </span>
    );
}