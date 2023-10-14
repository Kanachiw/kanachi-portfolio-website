import React from "react";
interface BlogPosts{
        "id": number,
        "attributes": {
          "Title": string,
          "description": string,
          "is_podcast":boolean
          "content":string
          "images": {
            "data": [
              {
                "id": number,
                "attributes": {
                  "name": string,
                  "alternativeText": string,
                  "caption":string,
                  "width": number,
                  "height": number,
                  "formats": {
                        "thumbnail": {
                            "name": string,
                            "hash":string,
                            "ext": string,
                            "mime": string,
                            "path": null,
                            "width": number,
                            "height": number,
                            "size": number,
                            "url": string,
                        },
                        "medium": {
                            "name": string,
                            "hash":string,
                            "ext": string,
                            "mime": string,
                            "path": null,
                            "width": number,
                            "height": number,
                            "size": number,
                            "url": string,
                        },
                        "large": {
                            "name": string,
                            "hash":string,
                            "ext": string,
                            "mime": string,
                            "path": null,
                            "width": number,
                            "height": number,
                            "size": number,
                            "url": string,
                        },
                        "small": {
                            "name": string,
                            "hash":string,
                            "ext": string,
                            "mime": string,
                            "path": null,
                            "width": number,
                            "height": number,
                            "size": number,
                            "url": string,
                        }
                    },
                  
                  "ext": string,
                  "size": number,
                  "url": string,
                  "previewUrl": string,
                  "provider": string,
                  "provider_metadata": string,
                }}]}
          "createdAt": string,
          "updatedAt": string,
        }
    }
  
export default BlogPosts