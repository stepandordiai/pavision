import { supabase } from "../supabase";

export async function getProducts() {
	const { data, error } = await supabase.from("products").select("*");

	return { data, error };
}

export async function getProductBySlug(slug: string) {
	const { data, error } = await supabase
		.from("products")
		.select("*")
		.eq("slug", slug)
		// TODO: learn this
		.maybeSingle();

	return { data, error };
}

// TODO: learn this
export const getRelatedProducts = (category: string, id: number) =>
	supabase
		.from("products")
		.select("id, slug, img, name, category, technology, brand")
		.eq("category", category)
		.neq("id", id)
		.limit(8);
