"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

export type ElasticGalleryItem = {
	id: string;
	title: string;
	description: string;
	tags: string[];
	links: { label: string; href: string }[];
	image: { src: string; alt?: string };
};

type ElasticGalleryProps = {
	items: ElasticGalleryItem[];
	defaultActiveId?: string;
	ariaLabel?: string;
};

export function ElasticGallery({ items, defaultActiveId, ariaLabel }: ElasticGalleryProps) {
	const [activeId, setActiveId] = useState(defaultActiveId ?? items[0]?.id);
	const baseId = useId();

	return (
		<div className="elastic-gallery" role="group" aria-label={ariaLabel}>
			{items.map((item) => {
				const isActive = item.id === activeId;
				const contentId = `${baseId}-${item.id}`;

				return (
					<div
						key={item.id}
						className={`elastic-panel${isActive ? " is-active" : ""}`}
						onMouseEnter={() => setActiveId(item.id)}
					>
						<div className="elastic-media">
							<Image src={item.image.src} alt={item.image.alt ?? ""} fill unoptimized className="elastic-image" />
							<div className="elastic-overlay" />
						</div>

						{/* Covers the panel: click/tap (touch) or keyboard focus opens it. */}
						<button
							type="button"
							className="elastic-trigger"
							aria-label={item.title}
							aria-expanded={isActive}
							aria-controls={contentId}
							onClick={() => setActiveId(item.id)}
							onFocus={() => setActiveId(item.id)}
						>
							<span className="elastic-label" aria-hidden="true">
								{item.title}
							</span>
						</button>

						<div id={contentId} className="elastic-content" inert={!isActive}>
							<h3 className="elastic-title">{item.title}</h3>
							<p className="elastic-desc">{item.description}</p>
							<ul className="elastic-tags">
								{item.tags.map((tag) => (
									<li key={tag} className="elastic-tag">
										{tag}
									</li>
								))}
							</ul>
							<div className="elastic-links">
								{item.links.map((link) => (
									<a key={link.href} href={link.href} className="elastic-link">
										{link.label}
										<ArrowUpRight size={14} aria-hidden="true" />
									</a>
								))}
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}
