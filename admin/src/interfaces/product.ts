export interface Product {
	id: string;
	slug: string;
	meta_title: string;
	meta_description: string;
	img: string | null;
	image_alt: string;
	name: string;
	is_active: boolean;
	created_at: string;
	category: string;
	technology: string;
	brand: string;
	description: string;
}

export interface ProductSave extends Omit<
	Product,
	"img" | "created_at" | "id"
> {
	// local file before upload
	img: File | null;
	current_img: string | null;
}
