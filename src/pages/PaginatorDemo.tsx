import React, { useMemo, useState } from "react";
import { createPaginator } from "../utils/createPaginator";
import "../styles.css";

export default function PaginatorDemo() {
  const [itemsText, setItemsText] = useState("1,2,3,4,5,6");
  const [pageSize, setPageSize] = useState<number>(2);

  const pages = useMemo(() => {
    const nums = itemsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number);
    return Array.from(createPaginator(nums, pageSize));
  }, [itemsText, pageSize]);

  return (
    <div className="card">
      <h2>Generator Pagination</h2>
      <p>Demonstrates the <code>createPaginator(items, pageSize)</code> generator with a simple UI.</p>

      <div className="grid" style={{ gridTemplateColumns: "1fr 190px" }}>
        <input
          type="text"
          value={itemsText}
          onChange={(e) => setItemsText(e.target.value)}
          placeholder="Comma separated numbers"
        />
        <input
          type="number"
          value={pageSize}
          onChange={(e) => setPageSize(parseInt(e.target.value || "1", 10))}
          min={1}
        />
      </div>

      <div style={{ marginTop: 16 }}>
        <strong>Pages:</strong>
        <ol>
          {pages.map((p, i) => (
            <li key={i}>{p.join(" ")}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
