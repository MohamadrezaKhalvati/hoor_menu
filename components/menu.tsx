"use client";

import { useState } from "react";
import { categories, copy, filterMenu, formatPrice, priceFor, type Blend, type CategoryId, type Locale } from "../lib/menu";

const blends = [
  { id: "30/70", label: "30% A / 70% R" },
  { id: "50/50", label: "50% A / 50% R" },
] as const;

export function Menu({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [blend, setBlend] = useState<Blend>("30/70");
  const text = copy[locale];
  const visibleCategories = filterMenu(selected, query);
  const secondary = locale === "fa" ? "en" : "fa";

  function select(category: CategoryId | "all") {
    setSelected(category);
    setQuery("");
  }

  return (
    <section className="container menu-shell" aria-label={text.categories}>
      <div className="menu-controls">
        <div className="search-wrap">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.search} aria-label={text.search} />
          {query && <button type="button" className="clear" onClick={() => setQuery("")} aria-label={text.clear}>×</button>}
        </div>
        <nav className="tabs" aria-label={text.categories}>
          <button type="button" aria-pressed={!query && selected === "all"} onClick={() => select("all")}>{text.all}</button>
          {categories.map((category) => <button key={category.id} type="button" aria-pressed={!query && selected === category.id} onClick={() => select(category.id)}>{category.name[locale]}</button>)}
        </nav>
      </div>
      <div className="results" aria-live="polite">
        {visibleCategories.map((category) => (
          <section className="menu-group" key={category.id} aria-labelledby={category.id}>
            <h2 className="section-heading" id={category.id}>{category.name[locale]}</h2>
            {category.items.some((item) => item.price?.kind === "blend") &&
              <div className="blend-panel">
                <div><h3>{text.blend}</h3><span>{text.blendDescription}</span></div>
                <div className="blend-options" role="group" aria-label={text.blend}>
                  {blends.map((option) => <button key={option.id} type="button" aria-pressed={blend === option.id} onClick={() => setBlend(option.id)}>{option.label}</button>)}
                </div>
              </div>}
            <ul className="list">
              {category.items.map((item) => {
                const price = priceFor(item, blend);
                return (
                  <li className="item" key={item.id}>
                    <div className="item-label">
                      <span className="item-name">{item.name[locale]}</span>
                      <span className="item-translation" lang={secondary} dir={secondary === "fa" ? "rtl" : "ltr"}>{item.name[secondary]}</span>
                    </div>
                    {price === null ? <span className="price ask">{text.ask}</span> :
                      <div className="price"><strong>{formatPrice(price, locale)}</strong><small>{text.currency}</small></div>}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        {visibleCategories.length === 0 && <p className="empty">{text.empty}</p>}
      </div>
    </section>
  );
}
