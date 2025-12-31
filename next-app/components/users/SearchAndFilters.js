"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function SearchAndFilters({ users }) {
  const router = useRouter();
  const params = useSearchParams();

  const [search, setSearch] = useState(params.get("q") || "");
  const [city, setCity] = useState(params.get("city") || "");
  const [company, setCompany] = useState(params.get("company") || "");

  const cities = useMemo(
    () => [...new Set(users.map((u) => u.address.city))],
    [users]
  );
  const companies = useMemo(
    () => [...new Set(users.map((u) => u.company.name))],
    [users]
  );

  useEffect(() => {
    const query = new URLSearchParams();
    if (search) query.set("q", search);
    if (city) query.set("city", city);
    if (company) query.set("company", company);

    router.push(`/users?${query.toString()}`);
  }, [search, city, company]);

  return (
    <div className="col-12 mb-4">
      <div className="row g-3">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search by name or email ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          >
            <option value="">All Companies</option>
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
