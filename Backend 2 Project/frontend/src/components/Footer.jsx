const Footer = () => {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="container py-8 md:py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xl font-light tracking-widest uppercase">Atelier</p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Atelier. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
