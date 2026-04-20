import { Fragment } from "react";
import type { Locale } from "../i18n";
import { arabicRuleBlocks } from "../rules/ar";
import { frenchRuleBlocks } from "../rules/fr";
import type { RuleBlock } from "../rules/types";

/**
 * Renders **bold** fragments inside rule copy (plain strings from rule blocks).
 */
const RichInline = ({ text }: { text: string }) => {
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.startsWith("**") && segment.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-amber-100">
              {segment.slice(2, -2)}
            </strong>
          );
        }
        return <Fragment key={index}>{segment}</Fragment>;
      })}
    </>
  );
};

const RuleBlocksView = ({ blocks }: { blocks: RuleBlock[] }) => (
  <div className="space-y-0">
    {blocks.map((block, index) => {
      switch (block.type) {
        case "h1":
          return (
            <h2
              key={index}
              id="rules-heading"
              className="gold-shimmer-text border-b border-amber-600/25 pb-4 text-2xl font-black sm:text-3xl"
            >
              <RichInline text={block.text} />
            </h2>
          );
        case "h2":
          return (
            <h3 key={index} className="mt-10 text-xl font-bold text-amber-100 first:mt-0">
              <RichInline text={block.text} />
            </h3>
          );
        case "h3":
          return (
            <h4 key={index} className="mt-6 text-lg font-semibold text-amber-200/95">
              <RichInline text={block.text} />
            </h4>
          );
        case "p":
          return (
            <p key={index} className="mt-3 leading-relaxed text-orange-100/85">
              <RichInline text={block.text} />
            </p>
          );
        case "ul":
          return (
            <ul key={index} className="mt-3 list-disc space-y-2 ps-5 text-orange-100/85">
              {block.items.map((item) => (
                <li key={item}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
          );
        case "ol":
          return (
            <ol key={index} className="mt-3 list-decimal space-y-2 ps-5 text-orange-100/85">
              {block.items.map((item) => (
                <li key={item}>
                  <RichInline text={item} />
                </li>
              ))}
            </ol>
          );
        case "divider":
          return <hr key={index} className="my-8 border-amber-600/25" />;
        default:
          return null;
      }
    })}
  </div>
);

interface Sou9RulesSectionProps {
  locale: Locale;
}

export const Sou9RulesSection = ({ locale }: Sou9RulesSectionProps) => {
  const blocks = locale === "ar" ? arabicRuleBlocks : frenchRuleBlocks;

  return (
    <section id="rules" aria-labelledby="rules-heading" className="scroll-mt-24 px-4 pb-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="section-pattern sou9-gold-card rounded-[28px] p-6 sm:p-10">
          <span className="fennek-decoration relative ms-auto block h-12 w-12 opacity-25" aria-hidden />
          <RuleBlocksView blocks={blocks} />
        </div>
      </div>
    </section>
  );
};
