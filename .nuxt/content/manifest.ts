export const checksums = {
  "caseStudies": "v3.5.0--MlOKMPf5407kx49bpDEwxABzUMdeT0YhK8arIMNCRhA"
}
export const checksumsStructure = {
  "caseStudies": "RMtsJCCz-rKzuD-LwgEvQF4WC0Mw6vSWGwGR9ZI3HwQ"
}

export const tables = {
  "caseStudies": "_content_caseStudies",
  "info": "_content_info"
}

export default {
  "caseStudies": {
    "type": "page",
    "fields": {
      "id": "string",
      "title": "string",
      "body": "json",
      "date": "string",
      "description": "string",
      "extension": "string",
      "heroImage": "string",
      "meta": "json",
      "navigation": "json",
      "path": "string",
      "seo": "json",
      "stats": "json",
      "stem": "string"
    }
  },
  "info": {
    "type": "data",
    "fields": {}
  }
}