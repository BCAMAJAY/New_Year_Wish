/* ============ APNI CHEEZEIN YAHAN DAALO (rebuild ki zaroorat nahi) ============ */
window.ULU = {
  voiceover: '',          // file audio/ folder mein daalo, phir:  'audio/voiceover.mp3'
  song: '',               // 'audio/our-song.mp3'   (khali = built-in music box melody)
  songTitle: 'Our Little Melody',
  timeline: [],           // website ko ?sync=1 ke saath kholo, tool yeh line bana dega
  photos: [
    { src: 'images/memories/memory-01.jpeg', caption: 'A quiet little moment', date: '' },
    { src: 'images/memories/memory-02.jpeg', caption: 'Close to you', date: '' },
    { src: 'images/memories/memory-03.jpeg', caption: 'Our goofy little side', date: '' },
    { src: 'images/memories/memory-04.jpeg', caption: 'Rainy day, together', date: '' },
    { src: 'images/memories/memory-05.jpeg', caption: 'A little us', date: '' },
    { src: 'images/memories/memory-06.jpeg', caption: 'My favourite look', date: '' },
    { src: 'images/memories/memory-07.png', caption: 'Saturday ❤️', date: '' },
    { src: 'images/memories/memory-08.png', caption: 'That lovely smile', date: '' },
  ],
  bottleMessage: 'Secret baat: is poore universe ki sabse pyaari cheez tum ho.',
  giftMessage: 'Meri taraf se ek chhota sa universe, sirf tumhare liye.',
  giftPhoto: '',          // 'images/memories/gift.jpg'
  // Optional (sirf hosted link / dev server par load honge, double-click par nahi):
  models: { ajay: '', sakku: '' },   // 'models/ajay/ajay.glb'
  hdri: '',                          // 'env/night.hdr'
  looks: {
    ajay:  { skin: '#d9a27c', hair: '#1c1310', outfit: '#3d2a6b', trim: '#ecd4a0' },
    sakku: { skin: '#e8b491', hair: '#24140f', outfit: '#e88aa6', trim: '#ecd4a0' },
  },
};
