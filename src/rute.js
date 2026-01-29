const { narokBuku, ambilSemuaBuku, ambilBukuById, editBukuById, hapusBukuById } = require('./handler');

const rute = [
  {
    method: 'POST',
    path: '/books',
    handler: narokBuku,
  },
  {
    method: 'GET',
    path: '/books',
    handler: ambilSemuaBuku,
  },
  {
    method: 'GET',
    path: '/books/{id}',
    handler: ambilBukuById,
  },
  {
    method: 'PUT',
    path: '/books/{id}',
    handler: editBukuById,
  },
  {
    method: 'DELETE',
    path: '/books/{id}',
    handler: hapusBukuById,
  },
];

module.exports = rute;

//xkskhekd
