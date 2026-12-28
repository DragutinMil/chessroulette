/** @jest-environment jsdom */
import { trackCoachMessage, trackEvent } from './analytics';

const USER = '0fad8992-1111-4222-8333-444455556666';

describe('trackEvent', () => {
  const gtag = jest.fn();

  beforeEach(() => {
    gtag.mockReset();
    (window as any).gtag = gtag;
    window.history.replaceState({}, '', '/');
  });

  it('salje event u GA4 property sa user_id iz URL-a', () => {
    window.history.replaceState({}, '', `/?userId=${USER}`);
    trackEvent('lesson_start', { lesson_level: 1, lesson_day: 3 });
    expect(gtag).toHaveBeenCalledWith('event', 'lesson_start', {
      user_id: USER,
      platform: 'web',
      lesson_level: 1,
      lesson_day: 3,
      send_to: 'G-XG2T0TFQWG',
    });
  });

  it('ne salje user_id gosta', () => {
    window.history.replaceState({}, '', '/?userId=guest-12');
    trackCoachMessage('review');
    expect(gtag).toHaveBeenCalledWith('event', 'ai_coach_message', {
      platform: 'web',
      agent: 'review',
      send_to: 'G-XG2T0TFQWG',
    });
  });

  it('ne puca bez gtag-a', () => {
    delete (window as any).gtag;
    expect(() => trackEvent('lesson_start')).not.toThrow();
  });
});
