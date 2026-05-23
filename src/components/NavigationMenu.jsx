export function NavigationMenu({ pages, activePage, onChange, brand, user }) {
  return (
    <aside className="navigation-menu" aria-label="Main navigation">
      <div className="brand-block">
        <span className="brand-mark">EF</span>
        <div>
          <strong>{brand}</strong>
          <small>{user.name}</small>
        </div>
      </div>

      <nav>
        {pages.map((page) => {
          const Icon = page.icon;
          return (
            <button
              key={page.id}
              type="button"
              className={activePage === page.id ? 'active' : ''}
              onClick={() => onChange(page.id)}
            >
              <Icon size={18} aria-hidden="true" />
              {page.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
