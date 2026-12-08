"use client";

import { useState, useEffect } from "react";

type Provider = {
  id: string;
  name: string;
  category: string;
  district: string;
  chiefdom?: string;
  location: string;
  contact: string;
  services: string[];
  cost: string;
};

export type FindServiceProps = {
  defaultDistrict?: string;
  defaultCategory?: string;
};

export function FindService({ defaultDistrict = "Kenema", defaultCategory = "Medical facility" }: FindServiceProps) {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const res = await fetch(
          `/api/rainbo-ai/providers?district=${encodeURIComponent(
            defaultDistrict
          )}&category=${encodeURIComponent(defaultCategory)}`
        );
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();
        setProviders(data as Provider[]);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    };
    fetchProviders();
  }, [defaultDistrict, defaultCategory]);

  if (loading) return <p>Loading services…</p>;
  if (error) return <p>Error loading services: {error}</p>;

  if (!providers.length) {
    return <p>No providers found for the selected district/category.</p>;
  }

  return (
    <section className="p-4">
      <h2 className="text-xl font-bold mb-3">Available Services</h2>
      <ul className="list-disc list-inside space-y-2">
        {providers.map((p) => (
          <li key={p.id} className="border-b pb-2">
            <strong>{p.name}</strong> ({p.category})
            <p className="text-sm margin-top-1">
              <strong>District:</strong> {p.district}{" "}{p.chiefdom ? `, Chiefdom: ${p.chiefdom}` : ""}
              <br />
              <strong>Location:</strong> {p.location}
              <br />
              <strong>Contact:</strong> {p.contact}
              <br />
              <strong>Services:</strong> {p.services.join(", ")}
              <br />
              <strong>Cost:</strong> {p.cost}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}