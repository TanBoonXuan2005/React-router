import { NavLink } from 'react-router';

function Header() {
  const links = [
    { label: 'Home', to: '/home' },
    { label: 'About', to: '/about' },
    { label: 'Dashboard', to: '/dashboard' },
  ];

  return (
    <div className="border h-[56px] px-4 flex items-center gap-x-2 justify-between">
      <p>Header</p>

      <div className="flex gap-x-4">
        {links.map((link) => (
          <NavLink
            className={({ isActive, isPending, isTransitioning }) =>
              [
                isPending ? 'pending' : '',
                isActive ? 'font-bold text-primary' : '',
                isTransitioning ? 'transitioning' : '',
              ].join(' ')
            }
            to={link.to}
            key={link.label}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default Header;
