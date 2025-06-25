class BucketListCtrl {
    constructor(GetBucketList) {
        'ngInject';

        this._GCPBucket = GetBucketList;
        this.spinnerContainerStyle = {
            position: 'relative',
            margin: 'auto',
            width: '100%',
            height: '150px'
        };
        this.loading = true;
        this.$onInit = () => this.getBucketList();
    }

    getBucketList() {
        if (this.bucketName) {
            this._GCPBucket
                .getBucketList(this.bucketName, this.prefix)
                .then((data) => {
                    this.data = data;
                    this.loading = false;
                })
                .catch((error) => console.log(error));
        } else {
            this.loading = false;
            throw new Error('Bucket name is required');
        }
    }
}

const BucketList = {
    bindings: {
        bucketName: '<',
        prefix: '<',
        isFile: '<'
    },
    templateUrl: 'components/bucketlist/bucketlist.html',
    controllerAs: 'vm',
    controller: BucketListCtrl
};
export default BucketList;