'use client';

import { Button } from '@/components/common';
import { Container } from '../Container/Container';
import { User } from '@/interfaces/entities/User';
import { 
  HeaderContainer, 
  HeaderContent, 
  LogoSection, 
  Logo, 
  Subtitle,
  UserSection,
  UserInfo,
  UserName,
  UserAvatar,
  StatusBadge,
  StatusDot,
} from './Header.styles';

interface HeaderProps {
  user?: User | null;
  onLogout?: () => void;
}

export function Header({ user, onLogout }: HeaderProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <HeaderContainer>
      <Container>
        <HeaderContent>
          <LogoSection>
            <Logo>Mini Feed</Logo>
            <Subtitle>Share your thoughts with the world</Subtitle>
          </LogoSection>
          
          <UserSection>
            {user && (
              <>
                <UserInfo>
                  <UserName>Hello, {user.name}!</UserName>
                </UserInfo>
                <UserAvatar>
                  {getInitials(user.name)}
                </UserAvatar>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onLogout}
                >
                  Logout
                </Button>
              </>
            )}
          </UserSection>
        </HeaderContent>
      </Container>
    </HeaderContainer>
  );
}
