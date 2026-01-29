const { nanoid } = require('nanoid');
const rakBuku = require('./buku');

const narokBuku = (request, h) => {
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = request.payload;

  if (name === undefined || name === '') {
    return h
      .response({
        status: 'fail',
        message: 'Gagal menambahkan buku. Mohon isi nama buku',
      })
      .code(400);
  }

  if (readPage > pageCount) {
    return h
      .response({
        status: 'fail',
        message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount',
      })
      .code(400);
  }

  const id = nanoid(16);
  const insertedAt = new Date().toISOString();
  const updatedAt = insertedAt;
  const finished = pageCount === readPage;

  const bukuBaru = {
    id,
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    insertedAt,
    updatedAt,
  };

  rakBuku.push(bukuBaru);

  return h
    .response({
      status: 'success',
      message: 'Buku berhasil ditambahkan',
      data: {
        bookId: id,
      },
    })
    .code(201);
};

const ambilSemuaBuku = (request) => {
  const { name, reading, finished } = request.query;

  let listBukuKu = rakBuku;

  if (name) {
    listBukuKu = listBukuKu.filter((item) => item.name.toLowerCase().includes(name.toLowerCase()));
  }

  if (reading !== undefined) {
    listBukuKu = listBukuKu.filter((item) => item.reading === Boolean(Number(reading)));
  }

  if (finished !== undefined) {
    listBukuKu = listBukuKu.filter((item) => item.finished === Boolean(Number(finished)));
  }

  return {
    status: 'success',
    data: {
      books: listBukuKu.map((item) => ({
        id: item.id,
        name: item.name,
        publisher: item.publisher,
      })),
    },
  };
};

const ambilBukuById = (request, h) => {
  const { id } = request.params;

  const bukuDitemukan = rakBuku.find((item) => item.id === id);

  if (!bukuDitemukan) {
    return h
      .response({
        status: 'fail',
        message: 'Buku tidak ditemukan',
      })
      .code(404);
  }

  return {
    status: 'success',
    data: {
      book: bukuDitemukan,
    },
  };
};

const editBukuById = (request, h) => {
  const { id } = request.params;
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = request.payload;

  if (!name) {
    return h
      .response({
        status: 'fail',
        message: 'Gagal memperbarui buku. Mohon isi nama buku',
      })
      .code(400);
  }

  if (readPage > pageCount) {
    return h
      .response({
        status: 'fail',
        message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount',
      })
      .code(400);
  }

  const index = rakBuku.findIndex((item) => item.id === id);

  if (index === -1) {
    return h
      .response({
        status: 'fail',
        message: 'Gagal memperbarui buku. Id tidak ditemukan',
      })
      .code(404);
  }

  const updatedAt = new Date().toISOString();
  const finished = pageCount === readPage;

  rakBuku[index] = {
    ...rakBuku[index],
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
    finished,
    updatedAt,
  };

  return {
    status: 'success',
    message: 'Buku berhasil diperbarui',
  };
};

const hapusBukuById = (request, h) => {
  const { id } = request.params;

  const index = rakBuku.findIndex((item) => item.id === id);

  if (index === -1) {
    return h
      .response({
        status: 'fail',
        message: 'Buku gagal dihapus. Id tidak ditemukan',
      })
      .code(404);
  }

  rakBuku.splice(index, 1);

  return {
    status: 'success',
    message: 'Buku berhasil dihapus',
  };
};

module.exports = {
  narokBuku,
  ambilSemuaBuku,
  ambilBukuById,
  editBukuById,
  hapusBukuById,
};

//xkskhekd
