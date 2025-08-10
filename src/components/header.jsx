import { Link, useSearchParams } from 'react-router-dom';
import { Button } from './ui/button';
import { SignedIn, SignedOut, SignIn, UserButton, useUser } from '@clerk/clerk-react';
import { BriefcaseBusiness, PenBox } from 'lucide-react';
import { useEffect, useState } from 'react';

const Header = () => {
  const [showSignIn, setShowSignIn] = useState(false);
  const [search, setSearch] = useSearchParams();
  const { user } = useUser();

  useEffect(() => {
    if (search.get('sign-in')) {
      setShowSignIn(true);
      search.delete('sign-in');
      setSearch(search);
    }
  }, [search, setSearch]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      setShowSignIn(false);
    }
  };

  const role = user?.publicMetadata?.role;

  return (
    <>
      <nav className="bg-gradient-to-r from-blue-500 border-b border-border shadow-sm py-3 px-6 flex justify-between items-center">
        <Link to="/">
          <img src="/logo_icon_text_only.png" className="h-14" alt="Logo" />
        </Link>

        <div className="flex gap-6 items-center">
          <SignedOut>
            <Button onClick={() => setShowSignIn(true)} className="button-primary">
              Login
            </Button>
          </SignedOut>

          <SignedIn>
            {/* {role === 'admin' && (
              <Link to="/post-job">
                <Button className="button-accent flex items-center gap-2">
                  <PenBox size={20} />
                  Post a Job
                </Button>
              </Link>
            )} */}

            <UserButton
              appearance={{
                elements: {
                  avatarBox: 'w-10 h-10',
                },
              }}
            >
              {role === 'admin' && (
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="View Application"
                    labelIcon={<BriefcaseBusiness size={15} />}
                    href="/saved-jobs"
                  />
                  <UserButton.Link
                    label="View Jobs"
                    labelIcon={<BriefcaseBusiness size={15} />}
                    href="/view-jobs"
                  />
                </UserButton.MenuItems>
              )}
            </UserButton>
          </SignedIn>
        </div>
      </nav>

      {showSignIn && (
<div
  className="fixed inset-0 flex items-center justify-center bg-transparent backdrop-blur-sm z-50"
  onClick={handleOverlayClick}
>

          <SignIn signUpForceRedirectUrl="/job-listing" fallbackRedirectUrl="/job-listing" />
        </div>
      )}
    </>
  );
};

export default Header;
