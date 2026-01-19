const sources = [
    {
        "context": {
            "name": "@nuxt/content@v3:urls",
            "description": "Generated from your markdown files.",
            "tips": [
                "Parsing the following collections: "
            ]
        },
        "fetch": "/__sitemap__/nuxt-content-urls.json",
        "sourceType": "app"
    },
    {
        "context": {
            "name": "nuxt:pages",
            "description": "Generated from your static page files.",
            "tips": [
                "Can be disabled with `{ excludeAppSources: ['nuxt:pages'] }`."
            ]
        },
        "urls": [
            {
                "loc": "/en/about",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/about"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/about"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/about"
                    }
                ]
            },
            {
                "loc": "/about",
                "_sitemap": "fr-FR",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/about"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/about"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/about"
                    }
                ]
            },
            {
                "loc": "/en",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/"
                    }
                ]
            },
            {
                "loc": "/",
                "_sitemap": "fr-FR",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/"
                    }
                ]
            },
            {
                "loc": "/en/stack",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/stack"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/stack"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/stack"
                    }
                ]
            },
            {
                "loc": "/stack",
                "_sitemap": "fr-FR",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/stack"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/stack"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/stack"
                    }
                ]
            },
            {
                "loc": "/en/contact",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/contact"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/contact"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/contact"
                    }
                ]
            },
            {
                "loc": "/contact",
                "_sitemap": "fr-FR",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/contact"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/contact"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/contact"
                    }
                ]
            },
            {
                "loc": "/en/projects",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/projects"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/projects"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/projects"
                    }
                ]
            },
            {
                "loc": "/projects",
                "_sitemap": "fr-FR",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/projects"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/projects"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/projects"
                    }
                ]
            },
            {
                "loc": "/en/manifesto",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/manifesto"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/manifesto"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/manifesto"
                    }
                ]
            },
            {
                "loc": "/manifesto",
                "_sitemap": "fr-FR",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/manifesto"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/manifesto"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/manifesto"
                    }
                ]
            },
            {
                "loc": "/en/playground",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/playground"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/playground"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/playground"
                    }
                ]
            },
            {
                "loc": "/playground",
                "_sitemap": "fr-FR",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/playground"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/playground"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/playground"
                    }
                ]
            },
            {
                "loc": "/en/design-system",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/design-system"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/design-system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/design-system"
                    }
                ]
            },
            {
                "loc": "/design-system",
                "_sitemap": "fr-FR",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/design-system"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/design-system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/design-system"
                    }
                ]
            },
            {
                "loc": "/en/uses/software",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/uses/software"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/uses/software"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/uses/software"
                    }
                ]
            },
            {
                "loc": "/uses/software",
                "_sitemap": "fr-FR",
                "alternatives": [
                    {
                        "hreflang": "en-US",
                        "href": "/en/uses/software"
                    },
                    {
                        "hreflang": "fr-FR",
                        "href": "/uses/software"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/uses/software"
                    }
                ]
            }
        ],
        "sourceType": "app"
    }
];

export { sources };
//# sourceMappingURL=global-sources.mjs.map
