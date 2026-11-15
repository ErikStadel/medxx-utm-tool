import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SavedLinks from './SavedLinks';
import TaxonomyManager from './TaxonomyManager';

const mockLinks = [
  {
    id: 1,
    utm_source: 'linkedin',
    utm_medium: 'paid_social',
    utm_campaign: 'healthhub_aerzte-allg_tofu',
    full_url: 'https://medatixx.de?utm_source=linkedin&utm_medium=paid_social&utm_campaign=healthhub_aerzte-allg_tofu',
    tracking_template: 'utm_source=linkedin&utm_medium=paid_social&utm_campaign=healthhub_aerzte-allg_tofu',
    created_by: 'anna',
    created_at: '2026-11-14T10:00:00Z',
  },
  {
    id: 2,
    utm_source: 'google',
    utm_medium: 'cpc',
    utm_campaign: 'xscribe_mfas_bofu',
    full_url: 'https://medatixx.de?utm_source=google&utm_medium=cpc&utm_campaign=xscribe_mfas_bofu',
    tracking_template: 'utm_source=google&utm_medium=cpc&utm_campaign=xscribe_mfas_bofu',
    created_by: 'max',
    created_at: '2026-11-14T11:00:00Z',
  },
];

const mockComponents = [
  { component_type: 'medium', slug: 'paid_social', is_active: true },
  { component_type: 'medium', slug: 'cpc', is_active: true },
  { component_type: 'topic', slug: 'healthhub', description: 'HealthHub', is_active: true },
  { component_type: 'topic', slug: 'xscribe', description: 'x.scribe', is_active: true },
];

const mockSources = [
  { id: 1, slug: 'al-data', label: 'al-DATA', category: 'partner', default_medium: 'offline', is_active: true, created_by: 'system' },
  { id: 2, slug: 'messe-muenchen', label: 'Messe München', category: 'event', default_medium: 'event', is_active: true, created_by: 'system' },
];

test('SavedLinks filtert nach Ersteller und Thema', () => {
  render(
    <MemoryRouter>
      <SavedLinks
        links={mockLinks}
        setLinks={jest.fn()}
        components={mockComponents}
        user={{ name: 'anna', role: 'standard' }}
        onLogout={jest.fn()}
      />
    </MemoryRouter>
  );

  expect(screen.getByText(/Alle gespeicherten Links \(2\)/i)).toBeInTheDocument();

  // Nach Ersteller filtern
  fireEvent.change(screen.getByLabelText('Ersteller filtern'), { target: { value: 'max' } });
  expect(screen.getByText(/Alle gespeicherten Links \(1\)/i)).toBeInTheDocument();
  expect(screen.getByText('xscribe_mfas_bofu')).toBeInTheDocument();
  expect(screen.queryByText('healthhub_aerzte-allg_tofu')).not.toBeInTheDocument();

  // Zurücksetzen und nach Thema filtern
  fireEvent.click(screen.getByRole('button', { name: /Filter zurücksetzen/i }));
  expect(screen.getByText(/Alle gespeicherten Links \(2\)/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText('Thema filtern'), { target: { value: 'healthhub' } });
  expect(screen.getByText(/Alle gespeicherten Links \(1\)/i)).toBeInTheDocument();
  expect(screen.getByText('healthhub_aerzte-allg_tofu')).toBeInTheDocument();
  expect(screen.queryByText('xscribe_mfas_bofu')).not.toBeInTheDocument();
});

test('TaxonomyManager trennt Service-Partner und Messen ohne partner-Prefix-Checkbox', () => {
  render(
    <MemoryRouter>
      <TaxonomyManager
        sources={mockSources}
        setSources={jest.fn()}
        components={mockComponents}
        setComponents={jest.fn()}
        user={{ name: 'anna', role: 'standard' }}
        onLogout={jest.fn()}
      />
    </MemoryRouter>
  );

  // Standardmäßig im Service-Partner Tab: nur Partner sichtbar, keine Partner-Prefix Checkbox
  expect(screen.getByText('al-DATA')).toBeInTheDocument();
  expect(screen.queryByText('Messe München')).not.toBeInTheDocument();
  expect(screen.queryByText(/Automatisches Prefix/i)).not.toBeInTheDocument();
  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();

  // Wechsel in den Tab "Messen & Events": nur Messen sichtbar
  fireEvent.click(screen.getByRole('button', { name: 'Messen & Events' }));
  expect(screen.getByText('Messe München')).toBeInTheDocument();
  expect(screen.queryByText('al-DATA')).not.toBeInTheDocument();
  expect(screen.getByText(/Automatisches Prefix \(messe-\)/i)).toBeInTheDocument();
});
