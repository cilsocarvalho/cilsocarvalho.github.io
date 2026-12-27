import { renderToString } from "react-dom/server";
import App from "@/App";
import { caseStudies } from "@/data/case-studies";

export { caseStudies };

export const renderHome = (): string => renderToString(<App />);
