import { stack } from "@/data/projects";
import { pad } from "@/lib/pad";

export function StackMatrix() {
  return (
    <dl className="divide-y divide-edge border-t border-edge">
      {stack.map(({ name, items }, index) => (
        <div key={name} className="gutter grid gap-3 py-5 md:grid-cols-[15.5rem_1fr]">
          <dt className="font-mono text-[0.8125rem] leading-6 text-fg">
            <span className="text-fg-subtle">
              {pad(index + 1)} {"//"}
            </span>{" "}
            {name}
          </dt>
          <dd>
            <ul className="flex flex-wrap gap-1.5">
              {items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
