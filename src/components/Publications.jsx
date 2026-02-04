import { useState } from "react";
import publications from "../data/publications";
import "../styles/publications.css";

export default function Publications() {
  const [filter, setFilter] = useState("All");

  const filteredData =
    filter === "All"
      ? publications
      : publications.filter((p) => p.type === filter);

  return (
    <section className="publications" id="publications">
      {/* HEADER */}
      <div className="pub-header">
        <div>
          <h2>Selected Publications</h2>
          <p>
            A selection of research papers published in peer-reviewed
            international journals and conferences.
          </p>
        </div>

        <div className="pub-filters">
          {["All", "Journal", "Conference"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* LIST */}
      <div className="pub-list">
        {filteredData.map((pub, index) => (
          <div className="pub-item" key={index}>
            <div className="pub-year">{pub.year}</div>

            <div className="pub-content">
              <h3>{pub.title}</h3>
              <p>{pub.venue}</p>
              <span className={`tag ${pub.type.toLowerCase()}`}>
                {pub.type}
              </span>
            </div>

            <a href={pub.link} className="pub-link" target="_blank">
              ↗
            </a>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="pub-footer">
        <a href="#" target="_blank">
          View Google Scholar Profile ↗
        </a>
      </div>
    </section>
  );
}
