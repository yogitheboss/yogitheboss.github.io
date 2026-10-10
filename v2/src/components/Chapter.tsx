export function Chapter({ n, title }: { n: number; title: string }) {
  return (
    <p className="chapter">
      <span>0{n}</span> {title}
    </p>
  )
}
