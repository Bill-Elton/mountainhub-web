import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyForm from "@/components/ApplyForm";
import { Hero } from "@/components/ui";

export const metadata: Metadata = { title: "Apply | Mountain Hub" };

export default function Apply() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero image="talent.jpg">
          <p className="eyebrow">Apply</p>
          <h1 className="display">Apply to a <em>Mountain Hub programme</em></h1>
          <p className="lead">Tell us where you are and what you are building. If nothing open fits, join your regional community and we will tell you when the next intake opens.</p>
        </Hero>

        <section className="section bg-sunk">
          <div className="container form-layout">
            <ApplyForm />
            <aside className="stack reveal-group" style={{ gap: 16 }}>
              <div className="card">
                <h2 className="h-small">Nothing open that fits?</h2>
                <p className="small">Join the innovation community in your region. We will tell you when the next intake opens.</p>
                <div><Link href="/programmes#communities" className="pill pill-dark">Find your community</Link></div>
              </div>
              <div className="card">
                <h3 className="h-small" style={{ fontSize: 16 }}>Ten regions</h3>
                <p className="small">Adamawa · Centre · East · Far North · Littoral · North · North-West · West · South · South-West</p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
