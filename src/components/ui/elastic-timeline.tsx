"use client";

import Image from "next/image";
import { useId, useState } from "react";

export type ElasticTimelineItem = {
	id: string;
	title: string;
	subtitle: string;
	meta: string;
	/** Short line shown while the row is closed. */
	teaser: string;
	description: string;
	image: { src: string; alt?: string };
	/** "dark" for white logos, "none" for logos that are already a filled square. */
	logo?: { src: string; tile?: "light" | "dark" | "none" };
};

type ElasticTimelineProps = {
	items: ElasticTimelineItem[];
	defaultActiveId?: string;
	ariaLabel?: string;
};

/**
 * A vertical timeline of horizontal rows. The active row expands to its full
 * description (same elastic easing as ElasticGallery); the others show a teaser.
 */
export function ElasticTimeline({ items, defaultActiveId, ariaLabel }: ElasticTimelineProps) {
	const [activeId, setActiveId] = useState(defaultActiveId ?? items[0]?.id);
	const baseId = useId();

	return (
		<ol className="timeline" aria-label={ariaLabel}>
			{items.map((item) => {
				const isActive = item.id === activeId;
				const bodyId = `${baseId}-${item.id}`;

				return (
					<li
						key={item.id}
						className={`timeline-item${isActive ? " is-active" : ""}`}
						onMouseEnter={() => setActiveId(item.id)}
					>
						<span className="timeline-marker" aria-hidden="true" />

						<div className="timeline-row">
							<div className="timeline-media" aria-hidden="true">
								<Image src={item.image.src} alt={item.image.alt ?? ""} fill unoptimized className="timeline-image" />
								<div className="timeline-overlay" />
							</div>

							<button
								type="button"
								className="timeline-header"
								aria-expanded={isActive}
								aria-controls={bodyId}
								onClick={() => setActiveId(item.id)}
								onFocus={() => setActiveId(item.id)}
							>
								{item.logo && (
									<span
										className={`timeline-logo${item.logo.tile ? ` is-${item.logo.tile}` : ""}`}
										aria-hidden="true"
									>
										{/* eslint-disable-next-line @next/next/no-img-element -- tiny local logo, no optimisation needed */}
										<img src={item.logo.src} alt="" />
									</span>
								)}
								<span className="timeline-heading">
									<span className="timeline-title">{item.title}</span>
									<span className="timeline-sub">
										<span>{item.subtitle}</span>
										<span className="timeline-sep" aria-hidden="true">
											·
										</span>
										<span>{item.meta}</span>
									</span>
									<span className="timeline-teaser" aria-hidden={isActive}>
										<span>{item.teaser}</span>
									</span>
								</span>
							</button>

							<div id={bodyId} className="timeline-body" inert={!isActive}>
								<div className="timeline-body-inner">
									<p>{item.description}</p>
								</div>
							</div>
						</div>
					</li>
				);
			})}
		</ol>
	);
}
