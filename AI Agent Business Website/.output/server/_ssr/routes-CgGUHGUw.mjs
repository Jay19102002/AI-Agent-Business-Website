import { r as __toESM } from "../_runtime.mjs";
import { a as Trigger2, b as require_react, h as Slot, i as Root2, n as Header, r as Item, t as Content2, y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { $ as Brain, A as Megaphone, B as Headphones, C as PhoneIncoming, D as Mic, E as PanelsTopLeft, F as Languages, G as Clock, H as Database, I as Landmark, J as Check, K as CircleCheck, L as Instagram, M as Linkedin, N as LifeBuoy, O as MessageCircle, P as Layers, Q as Building2, R as IndianRupee, S as PhoneMissed, T as Percent, U as Cpu, V as GraduationCap, W as CodeXml, X as CalendarClock, Y as ChartLine, Z as CalendarCheck, _ as Plug, a as Workflow, b as PhoneOutgoing, c as Users, d as Terminal, et as ArrowRight, f as Star, g as Repeat, h as ShieldCheck, i as Wrench, j as LoaderCircle, k as Menu, l as TrendingUp, m as ShoppingBag, n as Youtube, o as WandSparkles, p as Sparkles, q as ChevronDown, r as X, s as UtensilsCrossed, t as Zap, tt as Activity, u as Timer, v as Plane, w as PhoneCall, x as PhoneOff, y as Phone, z as HeartPulse } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/@radix-ui/react-slider+[...].mjs";
import { t as Root } from "../_libs/radix-ui__react-label.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CgGUHGUw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline",
			hero: "bg-brand text-primary-foreground font-semibold shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5 hover:brightness-110",
			glass: "glass-card text-foreground hover:border-primary/50 hover:text-primary transition-all",
			whatsapp: "bg-[oklch(0.72_0.17_150)] text-[oklch(0.16_0.03_250)] font-semibold hover:brightness-110 shadow-lg"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			xl: "h-13 rounded-full px-8 text-base",
			pill: "h-11 rounded-full px-6 text-sm",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var WHATSAPP_URL = "https://wa.me/919876543210";
var PHONE_NUMBER = "+91 98765 43210";
function Reveal({ children, delay = 0, className }) {
	const ref = (0, import_react.useRef)(null);
	const [shown, setShown] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				setShown(true);
				io.disconnect();
			}
		}, {
			threshold: .12,
			rootMargin: "0px 0px -60px 0px"
		});
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: cn("transition-none", className),
		style: shown ? { animation: `rise 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms both` } : { opacity: 0 },
		children
	});
}
function Waveform({ bars = 28, active = true, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex h-12 items-center justify-center gap-[3px]", className),
		"aria-hidden": true,
		children: Array.from({ length: bars }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "w-[3px] rounded-full bg-brand",
			style: {
				height: `${20 + i * 37 % 80}%`,
				animation: active ? `wave ${.7 + i % 6 * .13}s ease-in-out ${i * 45}ms infinite` : void 0,
				opacity: active ? 1 : .35,
				transform: active ? void 0 : "scaleY(0.3)"
			}
		}, i))
	});
}
function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("max-w-3xl", align === "center" ? "mx-auto text-center" : ""),
		children: [
			eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium tracking-wide text-primary uppercase",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-primary" }), eyebrow]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl leading-tight font-bold text-balance sm:text-4xl md:text-5xl",
				children: title
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-base text-muted-foreground sm:text-lg",
				children: subtitle
			})
		]
	});
}
function GlowBackdrop({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": true,
		className: cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-70 blur-3xl [background:var(--gradient-glow)]" })
	});
}
var inr = (n) => `₹${Math.round(n).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
var NAV = [
	{
		label: "About",
		href: "#about"
	},
	{
		label: "Services",
		href: "#services"
	},
	{
		label: "How it works",
		href: "#how-it-works"
	},
	{
		label: "Pricing",
		href: "#pricing"
	},
	{
		label: "Demo",
		href: "#demo"
	},
	{
		label: "Industries",
		href: "#industries"
	},
	{
		label: "ROI",
		href: "#roi"
	},
	{
		label: "FAQ",
		href: "#faq"
	}
];
function Navbar() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-border bg-background/85 backdrop-blur-xl" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "section-shell flex h-18 items-center justify-between py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "bg-brand grid size-9 place-items-center rounded-xl text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-lg font-bold tracking-tight",
						children: ["AgentNova", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary",
							children: "AI"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden items-center gap-7 lg:flex",
					children: NAV.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: n.href,
						className: "text-sm text-muted-foreground transition-colors hover:text-primary",
						children: n.label
					}, n.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden items-center gap-3 lg:flex",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "glass",
						size: "pill",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: WHATSAPP_URL,
							target: "_blank",
							rel: "noopener noreferrer",
							children: "WhatsApp"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "hero",
						size: "pill",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#lead",
							children: "Book a Free Demo"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "grid size-10 place-items-center rounded-xl border border-border lg:hidden",
					onClick: () => setOpen((v) => !v),
					"aria-label": "Toggle menu",
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-border bg-background/95 backdrop-blur-xl lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-shell grid gap-1 py-4",
				children: [NAV.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: n.href,
					onClick: () => setOpen(false),
					className: "rounded-lg px-2 py-2.5 text-sm text-muted-foreground hover:bg-surface hover:text-foreground",
					children: n.label
				}, n.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "hero",
					size: "pill",
					className: "mt-2",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#lead",
						onClick: () => setOpen(false),
						children: "Book a Free Demo"
					})
				})]
			})
		})]
	});
}
var BADGES = [
	{
		icon: Clock,
		label: "24/7 Availability"
	},
	{
		icon: Sparkles,
		label: "Human-Like Conversations"
	},
	{
		icon: Languages,
		label: "Hindi + English"
	},
	{
		icon: Plug,
		label: "Easy Integration"
	}
];
function CallCard() {
	const [seconds, setSeconds] = (0, import_react.useState)(83);
	(0, import_react.useEffect)(() => {
		const t = setInterval(() => setSeconds((s) => s + 1), 1e3);
		return () => clearInterval(t);
	}, []);
	const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
	const ss = String(seconds % 60).padStart(2, "0");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mx-auto w-full max-w-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-card glow-ring rounded-4xl relative overflow-hidden p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative flex size-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex size-full animate-ping rounded-full bg-[var(--success)] opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex size-2 rounded-full bg-[var(--success)]" })]
							}), "Incoming call"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: `${mm}:${ss}` })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-brand grid size-12 place-items-center rounded-2xl text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold",
							children: "Priya Mehta"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "+91 98213 44210 • New Lead"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 rounded-2xl border border-border bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] tracking-wide text-primary uppercase",
								children: "AI Agent speaking"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-sm text-foreground/90",
								children: "“Namaste Priya ji! I can book a site visit for the 2BHK in Andheri. Would Saturday 11 AM work for you?”"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waveform, {
								className: "mt-3 h-10",
								bars: 32
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid grid-cols-2 gap-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-surface-2 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: "Intent"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-semibold",
								children: "Site visit booking"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-surface-2 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: "Language"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-semibold",
								children: "Hinglish"
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-card animate-float absolute -right-3 -bottom-6 flex items-center gap-2.5 rounded-2xl px-4 py-3 sm:-right-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "size-4 text-[var(--success)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold",
					children: "Appointment Booked"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-muted-foreground",
					children: "Sat, 11:00 AM • Andheri West"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-card animate-float absolute -top-6 -left-3 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-left-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-medium",
					children: "Lead qualified in 42s"
				})]
			})
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 animate-pulse rounded-full bg-primary" }), "AI Voice Automation Agency • Made in India"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-6 text-4xl leading-[1.05] font-bold text-balance sm:text-5xl lg:text-6xl",
					children: [
						"AI Voice Agents That Work ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "24/7"
						}),
						" for Your Business."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-xl text-base text-muted-foreground sm:text-lg",
					children: "Automate customer calls, generate leads, qualify prospects, book appointments, and handle customer support with human-like AI voice agents."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "hero",
						size: "xl",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#lead",
							children: "Get Your AI Voice Agent"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "glass",
						size: "xl",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#demo",
							children: "Book a Free Demo"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-9 flex flex-wrap gap-x-6 gap-y-3",
					children: BADGES.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-2 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.icon, { className: "size-4 text-primary" }), b.label]
					}, b.label))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 120,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallCard, {})
			})]
		})]
	});
}
var TECH_STACK = [
	{
		category: "AI & LLM Orchestration",
		icon: Brain,
		items: [
			"Autonomous Agents",
			"Advanced RAG",
			"Pinecone",
			"Cohere",
			"ElevenLabs Voice AI",
			"n8n Workflow Automation"
		]
	},
	{
		category: "Languages & Core Development",
		icon: CodeXml,
		items: [
			"Python",
			"SQL",
			"Predictive Modeling",
			"Algorithmic Workflows"
		]
	},
	{
		category: "Data & Analytics",
		icon: ChartLine,
		items: [
			"Power BI",
			"Statistical Analysis",
			"Data Intelligence Pipelines"
		]
	},
	{
		category: "Web & Design Tools",
		icon: PanelsTopLeft,
		items: ["Figma", "Webflow"]
	}
];
var PROJECTS = [
	{
		icon: Cpu,
		title: "Autonomous Recommendation Engines",
		description: "Engineered intelligent pipelines designed to automate business insights and deliver precise predictive modeling (such as customer churn forecasting).",
		badge: "Predictive Analytics"
	},
	{
		icon: Mic,
		title: "Voice AI & Custom RAG Integration",
		description: "Developed interactive voice assistant capabilities combining ElevenLabs with real-time, context-aware RAG databases.",
		badge: "Voice & Vector AI"
	},
	{
		icon: Database,
		title: "End-to-End Data Pipelines",
		description: "Created streamlined data architectures to ingest, transform, and visualize business intelligence using modern analytical frameworks.",
		badge: "Data Intelligence"
	}
];
function AboutMe() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "about",
		className: "relative scroll-mt-24 overflow-hidden py-20 sm:py-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "About Me",
					title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Engineering the Next Wave of Autonomous AI" }),
					subtitle: "Bridging software engineering and intelligent agent automation."
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: 100,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-card glow-ring mt-14 rounded-4xl p-8 sm:p-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "size-4" }), "Postgraduate Computer Applications (MCA) Candidate"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "font-display text-2xl font-bold sm:text-3xl text-balance",
										children: ["Hi, I’m ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-gradient",
											children: "Jay Dewangan"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base text-foreground/90 leading-relaxed",
										children: "Welcome! If you are exploring the cutting edge of AI agent automation, intelligent workflows, and next-generation language model architectures, you are in the right place."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground leading-relaxed",
										children: "I’m Jay Dewangan, an AI Agent Developer and Postgraduate Computer Applications (MCA) candidate. My work sits at the intersection of robust software engineering and autonomous AI—designing intelligent systems that don't just process data, but actively reason, automate, and execute complex tasks."
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl border border-border bg-surface/80 p-6 sm:p-7 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "bg-brand grid size-10 place-items-center rounded-2xl text-primary-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "size-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold text-foreground text-sm",
										children: "AI Agent Developer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Jay Dewangan • MCA Candidate"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-border pt-4 text-xs space-y-2.5 text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Core Focus" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-foreground",
												children: "Autonomous Agents & RAG"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Workflow Engine" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-primary",
												children: "n8n + Pinecone"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voice Integration" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-foreground",
												children: "ElevenLabs Voice AI"
											})]
										})
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-12 border-t border-border pt-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "What I Do: Bridging AI and Automation" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground",
									children: "The modern technological landscape is shifting rapidly from static software to dynamic, autonomous agents. My core focus is building intelligent automation pipelines and Advanced Retrieval-Augmented Generation (RAG) architectures that empower systems to think contextually and act efficiently."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground",
									children: "Whether it's orchestrating multi-step workflows with tools like n8n, integrating vector databases like Pinecone, or deploying voice-enabled AI assistants via ElevenLabs, I specialize in turning complex AI concepts into production-ready solutions."
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center max-w-2xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-primary uppercase tracking-wide",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "size-3.5" }), " Core Technical Stack"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-2xl font-bold sm:text-3xl",
								children: "Toolkit & Daily Technologies"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Building reliable AI systems requires a diverse and modern toolkit. Here is a snapshot of the technologies I work with daily:"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
						children: TECH_STACK.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: idx * 60,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "glass-card h-full rounded-3xl p-6 transition-all hover:-translate-y-1 hover:border-primary/40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-10 place-items-center rounded-2xl border border-border bg-surface-2 text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(group.icon, { className: "size-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-semibold text-sm text-foreground",
										children: group.category
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-5 space-y-2",
									children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-2 text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-primary/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-foreground/90",
											children: item
										})]
									}, item))
								})]
							})
						}, group.category))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center max-w-2xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-accent uppercase tracking-wide",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5" }), " Portfolio"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-2xl font-bold sm:text-3xl",
								children: "Featured Projects & Innovations"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "My journey in software engineering and AI has led to the development of several high-impact solutions:"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-6 md:grid-cols-3",
						children: PROJECTS.map((proj, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: idx * 80,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "glass-card h-full rounded-3xl p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-accent/40",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid size-11 place-items-center rounded-2xl border border-border bg-surface text-accent",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(proj.icon, { className: "size-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent",
											children: proj.badge
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "mt-6 text-lg font-bold text-foreground",
										children: proj.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted-foreground leading-relaxed",
										children: proj.description
									})
								] })
							})
						}, proj.title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: 120,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-card glow-ring mt-16 rounded-4xl p-8 text-center sm:p-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-2xl font-bold sm:text-3xl",
								children: ["Let's Build Something ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient",
									children: "Intelligent"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-4 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed",
								children: "The future belongs to automated, adaptive systems. If you're looking to collaborate on advanced AI agent architectures, automate complex business workflows, or push the boundaries of what LLMs can achieve, let's connect and build the next wave of intelligent software together!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 flex flex-wrap justify-center gap-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "hero",
									size: "xl",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#lead",
										children: ["Connect & Collaborate ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 ml-1" })]
									})
								})
							})
						]
					})
				})
			]
		})]
	});
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
function PrivacyPolicyModal({ open, onOpenChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] max-w-3xl overflow-y-auto rounded-3xl border-border bg-background/95 p-6 backdrop-blur-xl sm:p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "border-b border-border pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "text-2xl font-bold",
					children: "Privacy Policy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-sm text-muted-foreground",
					children: "Last updated: August 17, 2026 • AgentNova AI"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-6 text-sm text-muted-foreground leading-relaxed",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-foreground mb-2",
						children: "1. Overview"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AgentNova AI (“we”, “our”, or “us”) respects your privacy and is committed to protecting the personal data of our website visitors, clients, and end-users. This Privacy Policy outlines how we collect, use, store, and safeguard information when you use our website, AI voice agents, and automation services." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold text-foreground mb-2",
							children: "2. Information We Collect"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We may collect the following categories of information:" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-2 list-disc pl-5 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Contact & Lead Details:"
								}), " Name, business name, phone number, email address, monthly call volume, and automation goals submitted via lead forms or WhatsApp."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Voice Data & Transcripts:"
								}), " Audio recordings, call metadata (duration, caller ID, timestamp), and conversation transcripts processed by our AI voice agents to fulfill inquiries, qualify leads, and schedule appointments."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Technical & Usage Data:"
								}), " IP address, browser type, device information, operating system, and interaction analytics collected through log files and performance tracking tools."] })
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold text-foreground mb-2",
							children: "3. How We Use Your Information"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Information collected is used strictly to:" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-2 list-disc pl-5 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Configure, train, and deploy customized AI agents tailored to your business operations." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Execute inbound/outbound calls, schedule appointments, and connect integrations (CRMs, Calendars, WhatsApp)." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Improve voice recognition accuracy, multi-turn reasoning, and system latency." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Respond to inquiries, send service notifications, and deliver customer support." })
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-foreground mb-2",
						children: "4. Data Storage & Security"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We enforce enterprise-grade security protocols, including AES-256 encryption at rest and TLS 1.3 encryption in transit. Voice recordings and transcripts are processed through secured vector databases and cloud infrastructure with strict access controls." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-foreground mb-2",
						children: "5. Third-Party Services"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "To deliver seamless AI voice and workflow automation, we integrate with trusted third-party service providers (e.g. ElevenLabs, Pinecone, Cohere, n8n, Twilio, and CRM providers). These providers process data solely on our behalf under strict confidentiality agreements." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-foreground mb-2",
						children: "6. Your Rights & Choices"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"You have the right to request access to, correction of, or deletion of your personal data or call recordings at any time. To exercise your privacy rights, please contact us at ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:privacy@agentnova.ai",
							className: "text-primary hover:underline",
							children: "privacy@agentnova.ai"
						}),
						"."
					] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-t border-border pt-4 text-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "For any privacy-related queries, reach out to Jay Dewangan, AI Agent Developer & Founder at AgentNova AI." })
					})
				]
			})]
		})
	});
}
function TermsModal({ open, onOpenChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] max-w-3xl overflow-y-auto rounded-3xl border-border bg-background/95 p-6 backdrop-blur-xl sm:p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "border-b border-border pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "text-2xl font-bold",
					children: "Terms & Conditions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-sm text-muted-foreground",
					children: "Last updated: August 17, 2026 • AgentNova AI"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-6 text-sm text-muted-foreground leading-relaxed",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-foreground mb-2",
						children: "1. Acceptance of Terms"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "By accessing or using the AgentNova AI platform, website, or voice automation services, you agree to be bound by these Terms & Conditions. If you do not agree to these terms, you may not access or use our services." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-foreground mb-2",
						children: "2. Services Provided"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AgentNova AI provides AI-powered voice agent development, custom RAG architecture implementation, multi-step workflow automation (via n8n), and smart lead generation integration for businesses." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold text-foreground mb-2",
							children: "3. User Obligations & Compliance"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "When utilizing our AI calling services, you agree to:" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-2 list-disc pl-5 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Comply with all local telecom, privacy, and consumer protection laws (including caller consent disclosures where applicable)." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Provide accurate business information and knowledge base materials for agent training." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Refrain from using AI agents for deceptive, harassing, unlawful, or spam operations." })
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-foreground mb-2",
						children: "4. AI Performance & Disclaimers"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Our AI voice agents are engineered using state-of-the-art language models and RAG database architectures. While we strive for optimal accuracy and human-like natural conversation, autonomous agents may occasionally produce unexpected responses. Clients maintain final responsibility for reviewing agent scripts and routing rules." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-foreground mb-2",
						children: "5. Intellectual Property"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "All proprietary code, voice agent architectures, custom prompt engineering, software designs, trademarks, and branding associated with AgentNova AI remain the exclusive intellectual property of AgentNova AI and Jay Dewangan." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold text-foreground mb-2",
						children: "6. Limitation of Liability"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AgentNova AI shall not be liable for any indirect, incidental, or consequential damages resulting from downtime, network outages, third-party API disruptions, or improper configuration outside our direct control." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-t border-border pt-4 text-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Questions regarding these terms? Contact us at ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "mailto:support@agentnova.ai",
								className: "text-primary hover:underline",
								children: "support@agentnova.ai"
							}),
							"."
						] })
					})
				]
			})]
		})
	});
}
var SERVICES = [
	{
		icon: Headphones,
		title: "AI Receptionist",
		desc: "Answers incoming calls, provides information, takes messages, and transfers calls to the right person."
	},
	{
		icon: PhoneOutgoing,
		title: "AI Sales Agent",
		desc: "Calls leads automatically, understands customer requirements, qualifies prospects, and schedules sales calls."
	},
	{
		icon: LifeBuoy,
		title: "AI Customer Support",
		desc: "Handles FAQs, order inquiries, complaints, service requests, and routine customer conversations."
	},
	{
		icon: CalendarClock,
		title: "AI Appointment Booking",
		desc: "Automatically schedules appointments through Google Calendar, Calendly, or your existing booking system."
	},
	{
		icon: Repeat,
		title: "AI Lead Follow-Up",
		desc: "Automatically calls new leads and follows up with prospects who haven't responded."
	},
	{
		icon: Megaphone,
		title: "AI Outbound Calling",
		desc: "Run automated campaigns for lead generation, surveys, reminders, confirmations, and customer reactivation."
	},
	{
		icon: MessageCircle,
		title: "AI WhatsApp + Voice",
		desc: "Connect voice calling with WhatsApp workflows for a complete customer communication system."
	},
	{
		icon: WandSparkles,
		title: "Custom AI Voice Agent",
		desc: "A fully customized agent trained on your products, services, FAQs, policies, and workflows."
	}
];
function Services() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "services",
		className: "scroll-mt-24 py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Services",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "AI Voice Automation Built for Your Business" }),
				subtitle: "Done-for-you voice agents, built, trained and managed by our team — not another tool you have to figure out."
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
				children: SERVICES.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 60,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "glass-card group h-full rounded-3xl p-6 transition-all hover:-translate-y-1 hover:border-primary/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-11 place-items-center rounded-2xl border border-border bg-surface-2 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-5 text-lg font-semibold",
								children: s.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground",
								children: s.desc
							})
						]
					})
				}, s.title))
			})]
		})
	});
}
var STEPS = [
	{
		n: "01",
		title: "Tell Us Your Business",
		desc: "We understand your business, customers, services, FAQs, and call requirements."
	},
	{
		n: "02",
		title: "We Build Your AI Agent",
		desc: "We create and train a customized AI voice agent around your business."
	},
	{
		n: "03",
		title: "Connect Your Systems",
		desc: "Integrate your CRM, calendar, website, WhatsApp, phone number, and other business tools."
	},
	{
		n: "04",
		title: "Launch & Automate",
		desc: "Your AI agent handles calls 24/7 while you monitor conversations and results."
	}
];
function HowItWorks() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "how-it-works",
		className: "relative scroll-mt-24 py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Process",
				title: "Live in days, not months",
				subtitle: "A simple four-step rollout handled end-to-end by our automation team."
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-14 right-0 left-0 hidden h-px bg-linear-to-r from-transparent via-primary/40 to-transparent lg:block" }), STEPS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 90,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-card relative h-full rounded-3xl p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient font-display text-3xl font-bold",
								children: s.n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 text-lg font-semibold",
								children: s.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground",
								children: s.desc
							})
						]
					})
				}, s.n))]
			})]
		})
	});
}
var INDUSTRIES = [
	{
		icon: Building2,
		title: "Real Estate",
		desc: "Automatically qualify property buyers and sellers and schedule site visits."
	},
	{
		icon: HeartPulse,
		title: "Healthcare",
		desc: "Handle appointment booking, reminders, confirmations, and basic patient queries."
	},
	{
		icon: GraduationCap,
		title: "Coaching & Education",
		desc: "Follow up with leads, answer course questions, and schedule counseling calls."
	},
	{
		icon: UtensilsCrossed,
		title: "Restaurants",
		desc: "Handle reservations, customer questions, and order-related calls."
	},
	{
		icon: ShoppingBag,
		title: "E-commerce",
		desc: "Handle order status, customer support, returns, and product inquiries."
	},
	{
		icon: Landmark,
		title: "Financial Services",
		desc: "Automate lead qualification, customer callbacks, and appointment scheduling."
	},
	{
		icon: Plane,
		title: "Travel",
		desc: "Handle inquiries, bookings, follow-ups, and customer support."
	},
	{
		icon: Wrench,
		title: "Home Services",
		desc: "Capture leads and automatically schedule service appointments."
	}
];
function Industries() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "industries",
		className: "scroll-mt-24 py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Industries",
				title: "Industries We Serve",
				subtitle: "Voice agents trained on the conversations that actually happen in your business."
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
				children: INDUSTRIES.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 50,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "glass-card h-full rounded-3xl p-6 transition-all hover:-translate-y-1 hover:border-accent/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "size-6 text-accent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-base font-semibold",
								children: s.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground",
								children: s.desc
							})
						]
					})
				}, s.title))
			})]
		})
	});
}
var BENEFITS = [
	{
		icon: Clock,
		title: "24/7 Availability",
		desc: "Never miss a customer call."
	},
	{
		icon: Zap,
		title: "Instant Lead Response",
		desc: "Contact new leads within seconds."
	},
	{
		icon: IndianRupee,
		title: "Lower Operating Costs",
		desc: "Automate repetitive phone work."
	},
	{
		icon: CalendarCheck,
		title: "More Appointments",
		desc: "Automatically qualify and schedule customers."
	},
	{
		icon: ShieldCheck,
		title: "Consistent Conversations",
		desc: "Every customer receives the same professional experience."
	},
	{
		icon: TrendingUp,
		title: "Scalable Calling",
		desc: "Handle hundreds or thousands of calls without hiring more staff."
	}
];
function Benefits() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "benefits",
		className: "relative scroll-mt-24 overflow-hidden py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Benefits",
				title: "Why Businesses Choose AI Voice Agents"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: BENEFITS.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 70,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-card relative h-full overflow-hidden rounded-3xl p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-brand absolute inset-x-0 top-0 h-px opacity-60" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.icon, { className: "size-6 text-primary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-lg font-semibold",
								children: b.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: b.desc
							})
						]
					})
				}, b.title))
			})]
		})
	});
}
var CAPABILITIES = [
	"Natural conversations",
	"Hindi voice agents",
	"English voice agents",
	"Multilingual support",
	"Lead qualification",
	"Appointment booking",
	"Customer support",
	"Call transfers",
	"Call recording",
	"Call transcription",
	"CRM updates",
	"Automated follow-ups",
	"Outbound campaigns",
	"FAQ knowledge base",
	"Custom business knowledge",
	"Real-time analytics"
];
function Capabilities() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Capabilities",
				title: "Everything Your AI Agent Can Do",
				subtitle: "Sixteen production-ready capabilities, switched on based on what your business needs."
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 flex flex-wrap justify-center gap-3",
				children: CAPABILITIES.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 25,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "glass-card inline-flex cursor-default items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-primary" }), c]
					})
				}, c))
			})]
		})
	});
}
var INTEGRATIONS = [
	"Google Calendar",
	"HubSpot",
	"Salesforce",
	"Zoho CRM",
	"WhatsApp",
	"Slack",
	"Zapier",
	"Make",
	"Twilio",
	"AirTable",
	"Google Drive",
	"Website forms",
	"Custom APIs"
];
function Integrations() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "integrations",
		className: "scroll-mt-24 py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Integrations",
				title: "Works With Your Existing Tools.",
				subtitle: "Your AI agent writes into the systems your team already uses."
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5",
				children: INTEGRATIONS.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 40,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-card flex h-full items-center gap-3 rounded-2xl px-4 py-4 transition-all hover:-translate-y-1 hover:border-primary/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "bg-brand grid size-9 shrink-0 place-items-center rounded-xl text-xs font-bold text-primary-foreground",
							children: n.slice(0, 2).toUpperCase()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-medium",
							children: n
						})]
					})
				}, n))
			})]
		})
	});
}
var PLANS = [
	{
		name: "Starter",
		price: "₹4,999",
		period: "/month",
		tagline: "Perfect for small businesses.",
		cta: "Start with Starter",
		features: [
			"1 AI Voice Agent",
			"Up to 500 minutes/month",
			"Inbound calls",
			"Basic outbound calling",
			"Lead qualification",
			"FAQ handling",
			"Appointment booking",
			"Call transcripts",
			"Basic analytics",
			"Hindi + English",
			"Email support"
		]
	},
	{
		name: "Growth",
		price: "₹9,999",
		period: "/month",
		tagline: "For growing businesses that want serious call automation.",
		cta: "Choose Growth",
		popular: true,
		features: [
			"1–2 AI Voice Agents",
			"Up to 1,500 minutes/month",
			"Inbound + outbound calls",
			"Lead qualification",
			"Automated follow-ups",
			"Appointment scheduling",
			"CRM integration",
			"Call recordings",
			"Call transcripts",
			"Advanced analytics",
			"Hindi + English + additional languages",
			"Human call transfer",
			"Priority support"
		]
	},
	{
		name: "Business",
		price: "₹19,999",
		period: "/month",
		tagline: "For businesses with high call volume.",
		cta: "Choose Business",
		features: [
			"Up to 5 AI Voice Agents",
			"Up to 4,000 minutes/month",
			"Advanced inbound/outbound automation",
			"Multiple campaigns",
			"CRM + API integrations",
			"Advanced lead qualification",
			"Custom workflows",
			"Custom AI personality",
			"Advanced analytics",
			"Multiple languages",
			"Human handoff",
			"Dedicated support"
		]
	},
	{
		name: "Enterprise",
		price: "Custom",
		period: " pricing",
		tagline: "For large organizations and high-volume call operations.",
		cta: "Talk to Our Team",
		features: [
			"Unlimited/custom AI agents",
			"Custom call volume",
			"Dedicated AI workflows",
			"Custom integrations",
			"Enterprise CRM integration",
			"API access",
			"Advanced reporting",
			"Dedicated account manager",
			"Priority support",
			"Custom deployment"
		]
	}
];
function Pricing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "pricing",
		className: "scroll-mt-24 py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Pricing",
					title: "Simple AI Voice Agent Pricing",
					subtitle: "Transparent monthly plans in ₹ INR. No long lock-ins, cancel or upgrade anytime."
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-5 lg:grid-cols-4",
					children: PLANS.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 70,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `glass-card relative flex h-full flex-col rounded-3xl p-7 ${p.popular ? "glow-ring border-primary/50" : ""}`,
							children: [
								p.popular && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-brand absolute -top-3 left-7 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider text-primary-foreground uppercase",
									children: "Most Popular"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-lg font-semibold",
									children: p.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-4 flex items-end gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-4xl font-bold",
										children: p.price
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "pb-1 text-sm text-muted-foreground",
										children: p.period
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted-foreground",
									children: p.tagline
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-6 grid gap-2.5",
									children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2.5 text-sm text-foreground/85",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 size-4 shrink-0 text-primary" }), f]
									}, f))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: p.popular ? "hero" : "glass",
									size: "pill",
									className: "mt-7 w-full",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#lead",
										children: p.cta
									})
								})
							]
						})
					}, p.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mt-8 max-w-2xl text-center text-xs text-muted-foreground",
					children: "Voice usage, telecom charges, and certain third-party integrations may be billed separately depending on your requirements."
				})
			]
		})
	});
}
var LINES = [
	"Namaste! You've reached AgentNova AI. How can I help you today?",
	"We build AI voice agents that answer and make calls for your business, 24/7.",
	"Plans start at ₹4,999 per month with Hindi and English support.",
	"Would you like me to book a free demo with our automation specialist?"
];
function DemoSection() {
	const [state, setState] = (0, import_react.useState)("idle");
	const [seconds, setSeconds] = (0, import_react.useState)(0);
	const [line, setLine] = (0, import_react.useState)(0);
	const timers = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => {
		if (state !== "live") return;
		const t = setInterval(() => setSeconds((s) => s + 1), 1e3);
		const l = setInterval(() => setLine((i) => (i + 1) % LINES.length), 4200);
		return () => {
			clearInterval(t);
			clearInterval(l);
		};
	}, [state]);
	(0, import_react.useEffect)(() => () => timers.current.forEach(clearTimeout), []);
	const start = () => {
		setState("connecting");
		setSeconds(0);
		setLine(0);
		timers.current.push(setTimeout(() => setState("live"), 1800));
	};
	const end = () => setState("idle");
	const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
	const ss = String(seconds % 60).padStart(2, "0");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "demo",
		className: "relative scroll-mt-24 overflow-hidden py-20 sm:py-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Live demo",
				title: "Experience Your AI Agent Before You Buy.",
				subtitle: "Ask anything about our services — the agent answers like a trained team member."
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 100,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "glass-card glow-ring mx-auto mt-14 max-w-3xl rounded-4xl p-8 sm:p-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative grid size-28 place-items-center",
								children: [state === "live" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-pulse-ring absolute inset-0 rounded-full border border-primary/60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "animate-pulse-ring absolute inset-0 rounded-full border border-primary/40",
									style: { animationDelay: "0.8s" }
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-brand grid size-20 place-items-center rounded-full text-primary-foreground",
									children: state === "connecting" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-8 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-8" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-6 text-sm tracking-wide text-muted-foreground uppercase",
								children: [
									state === "idle" && "AI Agent ready",
									state === "connecting" && "Connecting...",
									state === "live" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[var(--success)]",
										children: "AI Agent Online"
									})
								]
							}),
							state === "live" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display mt-2 text-3xl font-bold tabular-nums",
									children: `${mm}:${ss}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waveform, {
									className: "mt-5 h-16 w-full max-w-md",
									bars: 44
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 min-h-16 max-w-lg rounded-2xl border border-border bg-surface px-5 py-4 text-sm text-foreground/90",
									children: [
										"“",
										LINES[line],
										"”"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "destructive",
									size: "xl",
									className: "mt-8 rounded-full",
									onClick: end,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOff, { className: "size-4" }), " End Call"]
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 text-2xl font-bold",
									children: "Call Our AI Agent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 max-w-md text-sm text-muted-foreground",
									children: "Ask anything about our services."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "hero",
									size: "xl",
									className: "mt-8",
									onClick: start,
									disabled: state === "connecting",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }), state === "connecting" ? "Connecting..." : "Call Our AI Agent"]
								})
							] })
						]
					})
				})
			})]
		})]
	});
}
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" })]
}));
Slider.displayName = Slider$1.displayName;
function Field({ label, value, min, max, step, suffix, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-baseline justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			className: "text-sm text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-sm font-semibold text-primary",
			children: suffix === "₹" ? inr(value) : `${value.toLocaleString("en-IN")}${suffix}`
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
		className: "mt-3",
		value: [value],
		min,
		max,
		step,
		onValueChange: ([v]) => onChange(v ?? value)
	})] });
}
function RoiCalculator() {
	const [calls, setCalls] = (0, import_react.useState)(1200);
	const [duration, setDuration] = (0, import_react.useState)(3);
	const [staffCost, setStaffCost] = (0, import_react.useState)(6e4);
	const [leads, setLeads] = (0, import_react.useState)(400);
	const [conversion, setConversion] = (0, import_react.useState)(12);
	const r = (0, import_react.useMemo)(() => {
		const minutes = calls * duration;
		const monthlyCost = (minutes <= 500 ? 4999 : minutes <= 1500 ? 9999 : minutes <= 4e3 ? 19999 : 19999) + Math.max(0, minutes - 4e3) * 4;
		const savings = Math.max(0, staffCost - monthlyCost);
		const extraLeads = Math.round(leads * .35);
		return {
			monthlyCost,
			savings,
			extraLeads,
			appointments: Math.round((leads + extraLeads) * (conversion / 100) * 1.4),
			roi: monthlyCost > 0 ? (savings + extraLeads * 350) / monthlyCost * 100 : 0
		};
	}, [
		calls,
		duration,
		staffCost,
		leads,
		conversion
	]);
	const stats = [
		{
			label: "Monthly automation cost",
			value: inr(r.monthlyCost)
		},
		{
			label: "Potential monthly savings",
			value: inr(r.savings)
		},
		{
			label: "Additional leads handled",
			value: `+${r.extraLeads}`
		},
		{
			label: "Potential appointments",
			value: `${r.appointments}/mo`
		},
		{
			label: "Estimated ROI",
			value: `${Math.round(r.roi)}%`,
			highlight: true
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "roi",
		className: "scroll-mt-24 py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "ROI calculator",
				title: "See How Much You Can Save With AI Voice Automation.",
				subtitle: "Move the sliders to match your business and see your estimated monthly impact."
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-card grid gap-7 rounded-3xl p-7 sm:p-9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Monthly calls",
							value: calls,
							min: 100,
							max: 1e4,
							step: 100,
							suffix: " calls",
							onChange: setCalls
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Average call duration",
							value: duration,
							min: 1,
							max: 15,
							step: 1,
							suffix: " min",
							onChange: setDuration
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Current employee / call-centre cost",
							value: staffCost,
							min: 1e4,
							max: 5e5,
							step: 5e3,
							suffix: "₹",
							onChange: setStaffCost
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Monthly leads",
							value: leads,
							min: 20,
							max: 5e3,
							step: 20,
							suffix: " leads",
							onChange: setLeads
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Average conversion rate",
							value: conversion,
							min: 1,
							max: 60,
							step: 1,
							suffix: "%",
							onChange: setConversion
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: 120,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-card glow-ring grid h-full content-start gap-3 rounded-3xl p-7 sm:p-9",
						children: [stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex items-center justify-between rounded-2xl border border-border px-5 py-4 ${s.highlight ? "bg-brand text-primary-foreground" : "bg-surface"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-sm ${s.highlight ? "" : "text-muted-foreground"}`,
								children: s.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-xl font-bold",
								children: s.value
							})]
						}, s.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: "Estimates only. Actual results depend on your call volume, offer, and telecom setup."
						})]
					})
				})]
			})]
		})
	});
}
var KPIS = [
	{
		icon: PhoneCall,
		label: "Calls today",
		value: "184",
		delta: "+12%"
	},
	{
		icon: Activity,
		label: "Total calls",
		value: "5,412",
		delta: "+8%"
	},
	{
		icon: PhoneIncoming,
		label: "Answered calls",
		value: "5,287",
		delta: "97.6%"
	},
	{
		icon: PhoneMissed,
		label: "Missed calls",
		value: "125",
		delta: "-31%"
	},
	{
		icon: Users,
		label: "Leads qualified",
		value: "1,043",
		delta: "+19%"
	},
	{
		icon: CalendarCheck,
		label: "Appointments booked",
		value: "486",
		delta: "+24%"
	},
	{
		icon: Percent,
		label: "Conversion rate",
		value: "19.7%",
		delta: "+3.1%"
	},
	{
		icon: Timer,
		label: "Avg. call duration",
		value: "2m 48s",
		delta: "-14s"
	}
];
var CONVERSATIONS = [
	{
		name: "Ankit Verma",
		number: "+91 99876 21340",
		tag: "Site visit booked",
		city: "Pune",
		value: "₹85,00,000",
		time: "2 min ago"
	},
	{
		name: "Sneha Iyer",
		number: "+91 98450 77112",
		tag: "Lead qualified",
		city: "Bengaluru",
		value: "₹12,500",
		time: "9 min ago"
	},
	{
		name: "Mohd. Faizan",
		number: "+91 90123 48876",
		tag: "Support resolved",
		city: "Lucknow",
		value: "₹3,299",
		time: "21 min ago"
	},
	{
		name: "Kavya Reddy",
		number: "+91 96543 11220",
		tag: "Callback scheduled",
		city: "Hyderabad",
		value: "₹48,000",
		time: "37 min ago"
	}
];
function DashboardPreview() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Dashboard",
				title: "Every Call, Measured in Real Time",
				subtitle: "Track calls, leads, appointments and transcripts from one clean control room."
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 100,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-card mt-14 rounded-4xl p-5 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-brand grid size-10 place-items-center rounded-2xl text-primary-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "size-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display font-semibold",
									children: "Sharma Realty • AI Agent “Aarohi”"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Hindi + English • Inbound & Outbound"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-[var(--success)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 animate-pulse rounded-full bg-[var(--success)]" }), " Agent online"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
							children: KPIS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-border bg-surface p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(k.icon, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-primary",
											children: k.delta
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display mt-3 text-2xl font-bold",
										children: k.value
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: k.label
									})
								]
							}, k.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-border bg-surface p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: "Recent conversations"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 grid gap-2",
									children: CONVERSATIONS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-medium",
											children: c.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												c.number,
												" • ",
												c.city
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-full border border-primary/40 px-3 py-1 text-primary",
													children: c.tag
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: c.value
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: c.time
												})
											]
										})]
									}, c.number))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-border bg-surface p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold",
										children: "Live transcript"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waveform, {
										className: "mt-3 h-10",
										bars: 26
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 grid gap-3 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "rounded-xl bg-surface-2 px-3 py-2 text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-primary",
													children: "AI:"
												}), " Namaste! Sharma Realty se Aarohi bol rahi hoon. Aap 2BHK ke liye enquiry kar rahe the?"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "rounded-xl bg-surface-2 px-3 py-2 text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-accent",
													children: "Customer:"
												}), " Haan, budget around ₹85 lakh hai."]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "rounded-xl bg-surface-2 px-3 py-2 text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-primary",
													children: "AI:"
												}), " Perfect. Main Saturday 11 AM ka site visit book kar deti hoon."]
											})
										]
									})
								]
							})]
						})
					]
				})
			})]
		})
	});
}
var Accordion = Root2;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Trigger2, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = Trigger2.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = Content2.displayName;
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Root.displayName;
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var TESTIMONIALS = [
	{
		quote: "We were missing dozens of leads every week because nobody could answer calls instantly. Our AI agent now responds 24/7 and automatically books appointments.",
		name: "Rahul Sharma",
		role: "Real Estate Business Owner, Mumbai"
	},
	{
		quote: "Our clinic used to lose patients to busy phone lines. The Hindi voice agent now confirms appointments and sends reminders without any staff effort.",
		name: "Dr. Neha Kulkarni",
		role: "Multi-speciality Clinic, Pune"
	},
	{
		quote: "Follow-up calls to coaching enquiries used to take two counsellors. The AI agent handles the first call and only sends us serious admissions.",
		name: "Amit Bansal",
		role: "Founder, Career Coaching Institute, Delhi"
	},
	{
		quote: "During sale season our support line was flooded. AI voice + WhatsApp automation cut our call-centre cost by nearly 40% in three months.",
		name: "Sindhu Rao",
		role: "E-commerce Operations Head, Bengaluru"
	}
];
function Testimonials() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Social proof",
				title: "Trusted by Growing Indian Businesses"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid gap-5 md:grid-cols-2",
				children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 80,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "glass-card h-full rounded-3xl p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-1 text-accent",
								children: Array.from({ length: 5 }).map((_, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-4 fill-current" }, j))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
								className: "mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base",
								children: [
									"“",
									t.quote,
									"”"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
								className: "mt-5 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-brand grid size-10 place-items-center rounded-full text-sm font-bold text-primary-foreground",
									children: t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-semibold",
									children: t.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground",
									children: t.role
								})] })]
							})
						]
					})
				}, t.name))
			})]
		})
	});
}
var FAQS = [
	{
		q: "Can the AI speak Hindi?",
		a: "Yes. The AI voice agent can be configured for Hindi, English, Hinglish, and other supported languages, with a natural accent your customers are comfortable with."
	},
	{
		q: "Can I use my existing phone number?",
		a: "In most cases yes. Existing numbers can be connected depending on your telecom and voice setup — we review your current provider and recommend the cleanest routing option."
	},
	{
		q: "Can the AI transfer calls to my employees?",
		a: "Yes. You can configure rules for transferring important or complex calls to human team members, with full context passed along."
	},
	{
		q: "Can it book appointments?",
		a: "Yes. It connects with Google Calendar, Calendly, and most booking systems to schedule, reschedule, and confirm appointments automatically."
	},
	{
		q: "Can the AI call my leads automatically?",
		a: "Yes. You can configure outbound campaigns and automated follow-ups so every new lead is contacted within seconds."
	},
	{
		q: "Can I customize what the AI says?",
		a: "Yes. The AI is customized with your business information, tone, FAQs, scripts, and workflows before it ever speaks to a customer."
	},
	{
		q: "Are calls recorded?",
		a: "Recording depends on the configured setup and applicable consent and privacy requirements. We help you enable recording and disclosures correctly for your use case."
	},
	{
		q: "How much does it cost?",
		a: "Plans start at ₹4,999/month, with higher-volume Growth and Business plans and custom enterprise pricing available."
	}
];
function FAQ() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "faq",
		className: "scroll-mt-24 py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "FAQ",
				title: "Frequently Asked Questions"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 80,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
					type: "single",
					collapsible: true,
					className: "mx-auto mt-12 max-w-3xl",
					children: FAQS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
						value: f.q,
						className: "glass-card mb-3 rounded-2xl border px-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
							className: "text-left text-base font-medium hover:no-underline",
							children: f.q
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
							className: "text-sm text-muted-foreground",
							children: f.a
						})]
					}, f.q))
				})
			})]
		})
	});
}
var INDUSTRY_OPTIONS = [
	"Real Estate",
	"Healthcare",
	"Coaching & Education",
	"Restaurants",
	"E-commerce",
	"Financial Services",
	"Travel",
	"Home Services",
	"Other"
];
var VOLUME_OPTIONS = [
	"Under 200 calls",
	"200–1,000 calls",
	"1,000–5,000 calls",
	"5,000+ calls"
];
function LeadForm() {
	const [sent, setSent] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "lead",
		className: "relative scroll-mt-24 overflow-hidden py-20 sm:py-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "section-shell",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 lg:grid-cols-[0.9fr_1.1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						align: "left",
						eyebrow: "Get started",
						title: "Get Your Custom AI Voice Agent Plan",
						subtitle: "Tell us about your calls and we'll design an automation plan with pricing, workflows, and a live demo agent."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 grid gap-3 text-sm text-muted-foreground",
						children: [
							"Free consultation call",
							"Custom agent script for your business",
							"Go live in under 7 days"
						].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-primary" }),
								" ",
								x
							]
						}, x))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "whatsapp",
							size: "pill",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: WHATSAPP_URL,
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), " Chat on WhatsApp"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "glass",
							size: "pill",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+919876543210",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }),
									" ",
									PHONE_NUMBER
								]
							})
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: 120,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "glass-card glow-ring rounded-4xl p-7 sm:p-9",
						children: sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid place-items-center py-16 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-12 text-[var(--success)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display mt-5 text-xl font-bold",
									children: "Thanks! Our AI automation specialist will contact you shortly."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: "Prefer instant replies? Message us on WhatsApp."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "whatsapp",
									size: "pill",
									className: "mt-6",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: WHATSAPP_URL,
										target: "_blank",
										rel: "noopener noreferrer",
										children: "Continue on WhatsApp"
									})
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "grid gap-4",
							onSubmit: (e) => {
								e.preventDefault();
								setSent(true);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "name",
												children: "Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "name",
												required: true,
												placeholder: "Rahul Sharma"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "business",
												children: "Business Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "business",
												required: true,
												placeholder: "Sharma Realty"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "phone",
												children: "Phone Number"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "phone",
												required: true,
												type: "tel",
												placeholder: "+91 98765 43210"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "email",
												children: "Email"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "email",
												required: true,
												type: "email",
												placeholder: "you@company.in"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "industry",
												children: "Industry"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												id: "industry",
												required: true,
												defaultValue: "",
												className: "h-9 rounded-md border border-input bg-surface px-3 text-sm text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													disabled: true,
													children: "Select industry"
												}), INDUSTRY_OPTIONS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: o,
													children: o
												}, o))]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "volume",
												children: "Monthly Call Volume"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												id: "volume",
												required: true,
												defaultValue: "",
												className: "h-9 rounded-md border border-input bg-surface px-3 text-sm text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													disabled: true,
													children: "Select volume"
												}), VOLUME_OPTIONS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: o,
													children: o
												}, o))]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "goal",
										children: "What do you want to automate?"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										id: "goal",
										rows: 4,
										placeholder: "e.g. Answer missed calls, follow up with website leads, book site visits"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									variant: "hero",
									size: "xl",
									className: "mt-2 w-full",
									children: "Get My AI Automation Plan"
								})
							]
						})
					})
				})]
			})
		})]
	});
}
function FinalCTA() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden py-20 sm:py-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "section-shell",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-card glow-ring rounded-4xl px-6 py-16 text-center sm:px-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-3xl font-bold text-balance sm:text-5xl",
						children: ["Your Next Employee Could Be an ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "AI Voice Agent."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg",
						children: "Automate calls, capture more leads, book more appointments, and give your customers 24/7 support."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-9 flex flex-wrap justify-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "hero",
							size: "xl",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#lead",
								children: "Get Started for ₹4,999/month"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "glass",
							size: "xl",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#demo",
								children: "Book a Free Demo"
							})
						})]
					})
				]
			}) })
		})]
	});
}
var FOOTER_LINKS = [
	{
		title: "Company",
		items: [
			{
				label: "About",
				href: "#about"
			},
			{
				label: "AI Voice Agents",
				href: "#services"
			},
			{
				label: "Services",
				href: "#services"
			},
			{
				label: "Pricing",
				href: "#pricing"
			}
		]
	},
	{
		title: "Explore",
		items: [
			{
				label: "Industries",
				href: "#industries"
			},
			{
				label: "Integrations",
				href: "#integrations"
			},
			{
				label: "FAQ",
				href: "#faq"
			},
			{
				label: "Contact",
				href: "#lead"
			}
		]
	},
	{
		title: "Legal",
		items: [
			{
				label: "Privacy Policy",
				href: "#privacy",
				action: "privacy"
			},
			{
				label: "Terms & Conditions",
				href: "#terms",
				action: "terms"
			},
			{
				label: "Refund Policy",
				href: "#lead"
			}
		]
	}
];
function Footer({ onOpenPrivacy, onOpenTerms }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-border py-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell grid gap-10 lg:grid-cols-[1.4fr_2fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "bg-brand grid size-9 place-items-center rounded-xl text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-lg font-bold",
						children: ["AgentNova", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary",
							children: "AI"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xs text-sm text-muted-foreground",
					children: "AI-powered voice & workflow automation for modern businesses."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 flex gap-3",
					children: [
						{
							icon: Instagram,
							label: "Instagram",
							href: "https://instagram.com"
						},
						{
							icon: Linkedin,
							label: "LinkedIn",
							href: "https://linkedin.com"
						},
						{
							icon: Youtube,
							label: "YouTube",
							href: "https://youtube.com"
						},
						{
							icon: MessageCircle,
							label: "WhatsApp",
							href: WHATSAPP_URL
						}
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: s.href,
						target: "_blank",
						rel: "noopener noreferrer",
						"aria-label": s.label,
						className: "grid size-10 place-items-center rounded-xl border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "size-4" })
					}, s.label))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-8 sm:grid-cols-3",
				children: FOOTER_LINKS.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-semibold",
					children: col.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-2.5",
					children: col.items.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: l.href,
						onClick: (e) => {
							if (l.action === "privacy" && onOpenPrivacy) {
								e.preventDefault();
								onOpenPrivacy();
							} else if (l.action === "terms" && onOpenTerms) {
								e.preventDefault();
								onOpenTerms();
							}
						},
						className: "text-sm text-muted-foreground hover:text-primary cursor-pointer",
						children: l.label
					}) }, l.label))
				})] }, col.title))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-shell mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" AgentNova AI. All rights reserved."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Developed by ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold text-primary",
				children: "Jay Dewangan"
			})] })]
		})]
	});
}
function StickyCTAs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: "#lead",
		className: "bg-brand fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 rounded-l-xl px-3 py-4 text-xs font-semibold tracking-wide text-primary-foreground shadow-[var(--shadow-glow)] [writing-mode:vertical-rl] lg:block",
		children: "Book a Free Demo"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background/90 p-3 backdrop-blur-xl lg:hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "whatsapp",
			size: "pill",
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: WHATSAPP_URL,
				target: "_blank",
				rel: "noopener noreferrer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), " WhatsApp"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "hero",
			size: "pill",
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "tel:+919876543210",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }), " Call Now"]
			})
		})]
	})] });
}
function Index() {
	const [privacyOpen, setPrivacyOpen] = (0, import_react.useState)(false);
	const [termsOpen, setTermsOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background pb-20 lg:pb-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AboutMe, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Services, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowItWorks, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pricing, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Industries, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Benefits, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Capabilities, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Integrations, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoiCalculator, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardPreview, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FAQ, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadForm, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {
				onOpenPrivacy: () => setPrivacyOpen(true),
				onOpenTerms: () => setTermsOpen(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickyCTAs, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyPolicyModal, {
				open: privacyOpen,
				onOpenChange: setPrivacyOpen
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TermsModal, {
				open: termsOpen,
				onOpenChange: setTermsOpen
			})
		]
	});
}
//#endregion
export { Index as component };
