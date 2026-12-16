const API_URL = import.meta.env.VITE_API_URL;

export async function getAllBooks(signal) {
    const response = await fetch(`${API_URL}/common/books`, {
        signal
    });

    if (!response.ok) {
        throw new Error('Не удалось получить список книг')
    }

    const data = await response.json();

    return data;
}

// потом тут будут другие функции findOneBook(id), searchBooks(params), createBook(data), updateBook(id,data), deleteBook(id)