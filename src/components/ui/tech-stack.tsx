import type { LucideIcon } from "lucide-react";
import type { SimpleIcon } from "simple-icons";

export type TechItem = {
	name: string;
	/** A Simple Icons brand logo, or a Lucide icon for concepts without one. */
	icon: SimpleIcon | LucideIcon;
};

export type TechCategory = {
	name: string;
	items: TechItem[];
};

type TechStackProps = {
	title: string;
	categories: TechCategory[];
};

function isSimpleIcon(icon: TechItem["icon"]): icon is SimpleIcon {
	return typeof icon === "object" && "path" in icon;
}

function TechIcon({ icon }: { icon: TechItem["icon"] }) {
	if (isSimpleIcon(icon)) {
		return (
			<svg className="tech-icon" viewBox="0 0 24 24" fill={`#${icon.hex}`} aria-hidden="true">
				<path d={icon.path} />
			</svg>
		);
	}
	const Icon = icon;
	return <Icon className="tech-icon tech-icon--concept" aria-hidden="true" />;
}

export function TechStack({ title, categories }: TechStackProps) {
	return (
		<div className="tech-stack">
			<h2 className="tech-stack-title">{title}</h2>
			{categories.map((category) => (
				<div key={category.name} className="tech-category">
					<h3 className="tech-category-name">{`// ${category.name}`}</h3>
					<ul className="tech-icons">
						{category.items.map((item) => (
							// tabIndex -1: a tap focuses the item to show its label on touch screens,
							// without adding a Tab stop for every icon.
							<li key={item.name} className="tech-item" tabIndex={-1}>
								<TechIcon icon={item.icon} />
								<span className="tech-label">{item.name}</span>
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}
