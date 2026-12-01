import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

export default function ProductSearch() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState(searchParams.get("name") || "");

  const handleSearch = (e) => {
    navigate({
      pathname: "/data/product/search",
      search: `?name=${search}`,
    });
  };

  return (
    <div>
      <h2>Product Search</h2>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for a product"
      />
      <button onClick={handleSearch}>Search</button>
      <p>
        You searched for: {""}
        <span style={{ fontWeight: "bold" }}>
          {searchParams.get("name")
            ? searchParams.get("name")
            : "No search query provided."}
        </span>
      </p>
    </div>
  );
}
