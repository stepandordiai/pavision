import Image from "next/image";

const Loading = () => {
	return (
		<main className="loading" role="status">
			<Image
				src="/logo.svg"
				width={100}
				height={100}
				alt="Loading..."
				unoptimized
			/>
		</main>
	);
};

export default Loading;
