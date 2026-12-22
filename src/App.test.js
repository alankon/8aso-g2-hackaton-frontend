import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;

afterEach(() => {
  if (originalFetch === undefined) delete global.fetch;
  else global.fetch = originalFetch;
  jest.restoreAllMocks();
});

test('carrega a playlist e permite filtrar e limpar a busca', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      { song_id: 1, title: 'Horizonte', artist: 'Banda Alfa', genre: 'Rock' },
      { song_id: 2, title: 'Maré', artist: 'Grupo Beta', genre: 'Jazz' },
    ],
  });

  render(<App />);
  const search = screen.getByRole('textbox', { name: 'Buscar músicas' });
  expect(search).toBeDisabled();
  expect(await screen.findByText('Horizonte')).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith('$BACKEND_URL');
  expect(search).toBeEnabled();

  fireEvent.change(search, { target: { value: 'jAZZ' } });
  expect(screen.getByText('Maré')).toBeInTheDocument();
  expect(screen.queryByText('Horizonte')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Limpar busca' }));
  expect(screen.getByText('Horizonte')).toBeInTheDocument();
});

test('informa falha de carregamento e mantém a busca desabilitada', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  global.fetch = jest.fn().mockResolvedValue({ ok: false });
  render(<App />);
  expect(await screen.findByText(/Falha ao conectar/)).toBeInTheDocument();
  expect(screen.getByRole('textbox')).toBeDisabled();
});
