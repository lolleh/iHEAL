import { NextResponse } from "next/server";
import { SERVICE_PROVIDERS } from "@/lib/rainbo-ai/providers";

type Filter = {
  district?: string;
  category?: string;
};

export const GET = async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const district = searchParams.get("district");
  const category = searchParams.get("category");

  const filtered = SERVICE_PROVIDERS.filter((provider) => {
    const matchesDistrict = !district || provider.district === district;
    const matchesCategory = !category || provider.category === category;
    return matchesDistrict && matchesCategory;
  });

  return NextResponse.json(filtered);
};

export const dynamic = "force-dynamic";
export const revalidate = 0;