const nayok= {
    name: 'Sakib Khan',
    id: 12114,
    address: 'Dhaka',
    isSingle: true,
    friends: ['apu','reaz','salman'],
    movies: [{name: 'no-1', year: 2015}, {name: 'king Khan',year: 2026}],
    act: function(){
        console.log('acting koro');
        return 0;
    },
    car: {
        brand: 'tesla',
        price: 5000000,
        made: 2015,
        manufacturer: {
            name: 'tesla',
            CEO: "elon mask",
            country: 'USA'
        }

    }
}

console.log(nayok.movies[0].name);