/**
 * Social Media Platforms & Dynamic Routing Configuration
 * Centralized configuration for all social channels used across Header, Footer, and navigation.
 */
import {
  FaYoutube,
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaInstagram,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiGooglenews } from 'react-icons/si';

import {
  XCircleIcon,
  YouTubeCircleIcon,
  FacebookCircleIcon,
  LinkedInCircleIcon,
  WhatsAppCircleIcon,
  InstagramCircleIcon,
  GoogleNewsCircleIcon,
} from '../components/SocialIcons';

export const socialMediaLinks = [
  {
    id: 'x',
    key: 'x',
    title: 'X (Twitter)',
    name: 'X',
    url: 'https://twitter.com/navbharat',
    href: 'https://twitter.com/navbharat',
    fallbackUrl: 'https://twitter.com',
    bg: '#000000',
    color: '#ffffff',
    size: 15,
    Icon: FaXTwitter,
    HeaderIcon: FaXTwitter,
    FooterIcon: XCircleIcon,
  },
  {
    id: 'youtube',
    key: 'youtube',
    title: 'YouTube',
    name: 'YouTube',
    url: 'https://youtube.com/@navbharat',
    href: 'https://youtube.com/@navbharat',
    fallbackUrl: 'https://youtube.com',
    bg: '#ff0000',
    color: '#ffffff',
    size: 18,
    Icon: FaYoutube,
    HeaderIcon: FaYoutube,
    FooterIcon: YouTubeCircleIcon,
  },
  {
    id: 'facebook',
    key: 'facebook',
    title: 'Facebook',
    name: 'Facebook',
    url: 'https://facebook.com/navbharatlive',
    href: 'https://facebook.com/navbharatlive',
    fallbackUrl: 'https://facebook.com',
    bg: '#1877f2',
    color: '#ffffff',
    size: 15,
    Icon: FaFacebookF,
    HeaderIcon: FaFacebookF,
    FooterIcon: FacebookCircleIcon,
  },
  {
    id: 'linkedin',
    key: 'linkedin',
    title: 'LinkedIn',
    name: 'LinkedIn',
    url: 'https://linkedin.com/company/navbharat',
    href: 'https://linkedin.com/company/navbharat',
    fallbackUrl: 'https://linkedin.com',
    bg: '#0a66c2',
    color: '#ffffff',
    size: 15,
    Icon: FaLinkedinIn,
    HeaderIcon: FaLinkedinIn,
    FooterIcon: LinkedInCircleIcon,
  },
  {
    id: 'whatsapp',
    key: 'whatsapp',
    title: 'WhatsApp',
    name: 'WhatsApp',
    url: 'https://whatsapp.com/channel/navbharat',
    href: 'https://whatsapp.com/channel/navbharat',
    fallbackUrl: 'https://whatsapp.com',
    bg: '#25d366',
    color: '#ffffff',
    size: 18,
    Icon: FaWhatsapp,
    HeaderIcon: FaWhatsapp,
    FooterIcon: WhatsAppCircleIcon,
  },
  {
    id: 'instagram',
    key: 'instagram',
    title: 'Instagram',
    name: 'Instagram',
    url: 'https://instagram.com/navbharatlive',
    href: 'https://instagram.com/navbharatlive',
    fallbackUrl: 'https://instagram.com',
    bg: 'linear-gradient(135deg, #f58529 0%, #dd2a7b 50%, #8134af 100%)',
    color: '#ffffff',
    size: 17,
    Icon: FaInstagram,
    HeaderIcon: FaInstagram,
    FooterIcon: InstagramCircleIcon,
  },
  {
    id: 'googlenews',
    key: 'googlenews',
    title: 'Google News',
    name: 'Google News',
    url: 'https://news.google.com',
    href: 'https://news.google.com',
    fallbackUrl: 'https://news.google.com',
    bg: '#e8f0fe',
    color: '#4285f4',
    className: 'gnews',
    size: 16,
    Icon: SiGooglenews,
    HeaderIcon: SiGooglenews,
    FooterIcon: GoogleNewsCircleIcon,
  },
];

/**
 * Helper to find a social link by identifier or alias
 */
export function getSocialLink(id) {
  if (!id) return null;
  const clean = id.toLowerCase().trim();
  return (
    socialMediaLinks.find(
      (s) =>
        s.id === clean ||
        s.key === clean ||
        s.name.toLowerCase() === clean ||
        (clean === 'twitter' && s.id === 'x') ||
        (clean === 'gnews' && s.id === 'googlenews')
    ) || null
  );
}

/**
 * Returns the destination URL for a given social platform ID
 */
export function getSocialUrl(id) {
  const item = getSocialLink(id);
  return item ? (item.url || item.fallbackUrl) : '#';
}

/**
 * Returns dynamic route path for internal router support: /social/:platform
 */
export function getSocialRoute(id) {
  const item = getSocialLink(id);
  return item ? `/social/${item.id}` : '#';
}

export default socialMediaLinks;
