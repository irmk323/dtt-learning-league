INSERT INTO books (id, title, author, cover_url, total_chapters)
VALUES (1, 'Designing Data-Intensive Applications', 'Martin Kleppmann', '/book-cover.jpg', 12)
ON CONFLICT (id) DO NOTHING;