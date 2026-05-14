new Vue({

    el: '#trackingApp',

    data: {

        nomorDO: '',

        hasil: null,

        tracking: app.tracking

    },

    methods: {

        cekDO(){

            this.hasil =
            this.tracking[this.nomorDO]

        }

    },

    watch: {

        nomorDO(){

            console.log("Nomor DO berubah");

        }

    }

})