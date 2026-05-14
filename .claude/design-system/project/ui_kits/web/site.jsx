// site.jsx — composes the marketing site
function Site() {
  return (
    <div className="site-body">
      <SiteHeader />
      <Hero />
      <Pillars />
      <AppPreview />
      <GetStarted />
      <Footer />
    </div>
  );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Site />);
