function toTrustedHTML($sce){
  'ngInject';
  
  return (text) => $sce.trustAsHtml(text);
}

export default toTrustedHTML;