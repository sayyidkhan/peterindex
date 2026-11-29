import React from "react";
import { createRoot } from "react-dom/client";
import { LandingPage } from "../components/LandingPage";
import { RelationshipApp } from "../components/RelationshipApp";
import StackPage from "../app/stack/page";
import { OwnerWorkspace } from "./owner";
import "./standalone.css";
const path=window.location.pathname.replace(/\/$/,"")||"/";
function App(){
 if(path==="/private")return <OwnerWorkspace/>;
 if(path==="/app")return <><aside className="pi-independent-banner"><span><b>Public demo</b> · Fictional contacts, scripted answers, no server-side saving. Please use sample data only.</span><a href="/private">Private workspace ↗</a></aside><RelationshipApp logoutPath="/" mcpEndpoint={location.origin+"/api/mcp"} demoOnly/></>;
 if(path==="/stack")return <><aside className="pi-independent-banner"><span>Independent deployment: Cloudflare Workers, React, D1 and owner-only Cloudflare Access. The page below describes the original hackathon build.</span><a href="/private">Private workspace ↗</a></aside><StackPage/></>;
 return <><LandingPage/><div className="pi-owner-footer"><a href="/private">Owner sign-in · Private workspace ↗</a></div></>;
}
createRoot(document.getElementById("root")!).render(<App/>);
