export default class GCPBucket {
  constructor($q, $http, $exceptionHandler, $sce) {
    'ngInject';

    this._$q = $q;
    this._$http = $http;
    this._$exceptionHandler = $exceptionHandler;
    this._$sce = $sce;
  }

  formatBytes(bytes, decimals = 1) {
    if (!+bytes) return '0 B'

    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['B', 'K', 'M', 'G', 'T', 'P', 'E', 'Z', 'Y']

    const i = Math.floor(Math.log(bytes) / Math.log(k))

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
  }

  getBucketList(bucketName, prefix) {
    let url = this._$sce.trustAsResourceUrl(['https://storage.googleapis.com/storage/v1/b/', bucketName, '/o'].join(''));
    if (prefix) {
      url = this._$sce.trustAsResourceUrl(['https://storage.googleapis.com/storage/v1/b/', bucketName, '/o', '?prefix=', prefix].join(''));
    }
    return this._$http.get(url)
      .then((response) => {
        const data = [];
        if (response.data.errCode) {
          return this._$q.reject(response.data.errCode + ': ' + response.data.errMsg);
        } else {
          for (let i = 0; i < response.data.items.length; i++) {
            if (response.data.items[i].name.endsWith('.gitignore')) {
              continue;
            }
            const lastSlashIndex = response.data.items[i].name.lastIndexOf('/');
            const fileName = response.data.items[i].name.substring(lastSlashIndex + 1);
            const size = this.formatBytes(response.data.items[i].size);
            let lastModified = response.data.items[i].updated;
            const timeIndex = lastModified.indexOf('T');
            lastModified = timeIndex !== -1 ? lastModified.substring(0, timeIndex) : lastModified;
            data.push({
              path: [bucketName, '/', response.data.items[i].name].join(''),
              id: i,
              file: fileName,
              size: size,
              lastModified: lastModified
            });
          }
          return data;
        }
      })
      .catch((error) => this._$exceptionHandler(error));
  }
}