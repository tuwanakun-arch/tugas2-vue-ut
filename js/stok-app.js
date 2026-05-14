new Vue({

    el: '#app',

    data: {

        search: '',

        stok: app.stok

    },

    computed: {

        filteredStok(){

            return this.stok.filter(item =>

                item.judul.toLowerCase()
                .includes(this.search.toLowerCase())

            )

        }

    },

    watch: {

        search(){

            console.log("Search berubah")

        }

    }

})