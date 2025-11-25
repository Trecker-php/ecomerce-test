import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import axios, { AxiosInstance } from 'axios';
import { product_product_web } from './product_product_web.entity';
import { Repository, In } from 'typeorm';
import { product_category_web } from '../categorias/category.entity';

@Injectable()
export class ProductosService {
    constructor(
        @InjectRepository(product_product_web)
        private productRepository: Repository<product_product_web>,
        @InjectRepository(product_category_web)
        private categoryRepository: Repository<product_category_web>,
    ) { }

    private createAxiosInstance(token: string): AxiosInstance {
        return axios.create({
            baseURL: 'https://pruebas.pintacuario.mx/api',
            timeout: 5000,
            headers: {
                Authorization: `Bearer ${token}`, // Usa el token recibido
                ContentType: 'application/json',
            },
        });
    }   

    public async temp(id: number, token: string): Promise<any> {
        const axiosInstance = this.createAxiosInstance(token); // Crear una instancia con el token

        try {
            const response = await axiosInstance.get(`/${id}`);
            return response.data;
        } catch (error) {
            return {
                error:error.message,
                errorFull: error,
                path:axiosInstance.defaults.baseURL + `/${id}`
            }
        }
    }

    // Método genérico para GET
    private async getData(path: string, token: string): Promise<any> {
         const axiosInstance = this.createAxiosInstance(token)
        try {
            const response = await axiosInstance.get(path);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    // Método genérico para POST
    private async postData(path: string, data: any, token: string): Promise<any> {
        const axiosInstance = this.createAxiosInstance(token); // Crear una instancia con el token

        try {
            const response = await axiosInstance.post(path, data);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    // metodo genetico para PUT
    private async putData(path: string, data: any, token: string): Promise<any> {
        const axiosInstance = this.createAxiosInstance(token); // Crear una instancia con el token

        try {
            const response = await axiosInstance.put(path, data);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getProducts(token: string): Promise<any> {
        try {
            const response = await this.getData('products', token); // Llama a la API externa usando el token

            const productsData = Array.isArray(response) ? response : response.data;

            if (!Array.isArray(productsData)) {
                throw new Error('Invalid response format: expected array of products');
            }

            const savePromises = productsData.slice(0,5).map(async (product: any) => {
                try {
                    if (!product?.id || !product?.name) {
                        throw new Error(`Invalid product data: missing required fields for product ${product?.id}`);
                    }

                    const productExists = await this.productRepository.findOne({
                        where: { odoo_product_id: product.id },
                    });

                    const productData = {
                        name: product.name,
                        default_code: product.default_code || null,
                        list_price: typeof product.list_price === 'number' ?
                            product.list_price :
                            parseFloat(product.list_price) || 0,
                        uom_id: product.uom_id || null,
                        categ_id: product.categ_id || null,
                        odoo_product_id: product.id,
                        barcode: product.barcode === false ? null : product.barcode,
                        updated_at: new Date(),
                    };

                    if (!productExists) {
                        await this.productRepository.save({
                            ...productData,
                            created_at: new Date(),
                        });
                    }
                    // } else { 
                    //     await this.productRepository.update(
                    //         { odoo_product_id: product.id },
                    //         productData,
                    //     );
                    // }
                    return {
                        success: true,
                        producTest:productData,
                        productId: product.id,
                        action: productExists ? 'updated' : 'created',
                    };

                } catch (error) {
                    console.error(`Error processing product ${product?.id}:`, error);
                    return {
                        success: false,
                        productId: product?.id,
                        error: error.message,
                        productData: product,
                    };
                }
            });

            const results = await Promise.all(savePromises);
            const errors = results.filter(result => !result.success);
            const successCount = results.filter(result => result.success).length;

            const producttest = results.map(r => r.producTest);

            const summary = {
                total: results.length,
                successful: successCount,
                failed: errors.length,
                test: producttest,
                created: results.filter(r => r.success && r.action === 'created').length,
                updated: results.filter(r => r.success && r.action === 'updated').length,
            };

            if (errors.length > 0) {
                return {
                    success: false,
                    message: `${successCount} products saved successfully, ${errors.length} failed`,
                    summary,
                    errors: errors.map(error => ({
                        productId: error.productId,
                        error: error.error,
                        data: error.productData,
                    })),
                };
            }

            return {
                success: true,
                message: `${successCount} products saved successfully`,
                summary,
            };

        } catch (error) {
            console.error('Critical error in getProducts:', error);
            return {
                success: false, 
                message: 'Error saving products',
                error: error.message,
            };
        }
    }

    async getAllProductsOdoo(token: string): Promise<any> {
        try {
            const products = await this.getProducts(token);
            return {
                success: true,
                data: products,
                message: 'All products retrieved',
            }
        } catch (error) {
            return {
                success: false,
                message: error.message,
                error: error
            }
        }
    }

    async getAllProductsDB(): Promise<any> {
        try {
            const productos = await this.productRepository.find();
            // Calcular el iva antes de mostrar
            const productosConIVA = productos.map(p => ({ ...p, list_price: p.list_price * 1.16 }));
            return {
                status: 200,
                message: 'Productos encontrados',
                data: productosConIVA
            }
        } catch (error) {
            return {
                status: 500,
                message: 'Error',
                data: error
            }
        }
    }
    //buscar los productos
    async searchProductsDB(): Promise<any[]> {
        try {
            const response = await this.getAllProductsDB();

            if (response.status === 200) {
                return response.data;
            } else {
                return [];
            }
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    }

    async getAllCategoriesDB(): Promise<any> {
        try {
            const cat = await this.categoryRepository.find();

            return {
                status: 200,
                message: 'categorias encontradas',
                data: cat
            }
        } catch (error) {
            return {
                status: 500,
                message: 'Error',
                data: error
            }
        }
    }
    async SearchCategoriesDB(): Promise<any[]> {
        try {
            const response = await this.getAllCategoriesDB();

            if (response.status === 200) {
                return response.data;
            } else {
                return [];
            }
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    }
    async getProductByTag(tag: string): Promise<any> {
        try{
            const response = await this.productRepository.find({
                where: { tag: In([tag.toUpperCase()]) }
            })
            if(response.length > 0){
            return {
                status: 200,
                message: 'Productos encontrados',
                data: response
            }}
            else{
                return {
                    status: 404,
                    message: 'No se encontraron productos con la etiqueta especificada',
                    data: []
                }
            }

        }
        catch (error){
            return {
                status: 500,
                message: 'Error',
                data: error
            }

        }
    }

    async getColors(): Promise<any[]> {
        return [
            {
                name: "Off Whites",
                tailwind: ["#EEEEE7", ],
                variants: [
                    { hex: "#FBF7CC", name: "AP1-1 Sheer Batiste" },
                    { hex: "#FBF9D2", name: "AP1-2 Little Maid" },
                    { hex: "#F9F6CD", name: "AP1-3 Powder Yellow" },
                    { hex: "#F8F6CF", name: "AP1-4 White Asparagus" },
                    { hex: "#FEFFE7", name: "AP1-5 Sun Glint" },
                    { hex: "#FFFFDC", name: "AP1-6 Daisy White" },
                    { hex: "#F9F7D7", name: "AP2-1 Minted Lemon" },
                    { hex: "#FAF4D7", name: "AP2-2 Sandlight" },
                    { hex: "#FFFFEA", name: "AP2-3 Gossamer White" },
                    { hex: "#F9F3D2", name: "AP2-4 Little Angel" },
                    { hex: "#FFFFE9", name: "AP2-5 Creamy White" },
                    { hex: "#FFF9D2", name: "AP2-6 Ivory Yellow" },
                    { hex: "#FBF3CA", name: "AP3-1 Ivory Palm" },
                    { hex: "#FFFFEF", name: "AP3-2 Snow White" },
                    { hex: "#FFFFEE", name: "AP3-3 Swan Wing" },
                    { hex: "#FFFBDC", name: "AP3-4 Hearth Candle" },
                    { hex: "#FAF6DB", name: "AP3-5 Cottonfield" },
                    { hex: "#FAF3DA", name: "AP3-6 Light Approach" },
                    { hex: "#FCF1D3", name: "AP4-1 Moccasin Print" },
                    { hex: "#FAF2DD", name: "AP4-2 Bare Essence" },
                    { hex: "#FBFDF2", name: "AP4-3 White Lace" },
                    { hex: "#FAF6E4", name: "AP4-4 Blush" },
                    { hex: "#F9EFD9", name: "AP4-5 Victorian White" },
                    { hex: "#FAF5E3", name: "AP4-6 Peach Pinch" },
                    { hex: "#F8F6E8", name: "AP5-1 Intimate White" },
                    { hex: "#FAFCEF", name: "AP5-2 Hush White" },
                    { hex: "#FDFAE7", name: "AP5-3 Timid Pink" },
                    { hex: "#FEFBEC", name: "AP5-4 Bare Blush" },
                    { hex: "#FDF4E1", name: "AP5-5 Autumn White" },
                    { hex: "#FDF3E2", name: "AP5-6 Pink Puff" },
                    { hex: "#F1E8D8", name: "AP6-1 Mauve Bisque " },
                    { hex: "#F8F1E3", name: "AP6-2 Sleepy Pink" },
                    { hex: "#F5F1E4", name: "AP6-3 Mobe Pearl" },
                    { hex: "#FAF7EC", name: "AP6-4 Angelic Pink" },
                    { hex: "#FFFEF9", name: "AP6-5 Sugar Pink" },
                    { hex: "#F7EFE3", name: "AP6-6 Rosy Dawn" },
                    { hex: "#F8EEE3", name: "AP7-1 Rose Fragance " },
                    { hex: "#F9F6F1", name: "AP7-2 White Dawn" },
                    { hex: "#F9F6F0", name: "AP7-3 Drifting Cloud" },
                    { hex: "#FAF7F0", name: "AP7-4 White Peony" },
                    { hex: "#F5EEE5", name: "AP7-5 Lullaby " },
                    { hex: "#FCECDD", name: "AP7-6 Iced Ginger" },
                    { hex: "#FCF4EE", name: "AP8-1 Snowbush Rose" },
                    { hex: "#F9EFE9", name: "AP8-2 Felicia Rose " },
                    { hex: "#F9F3ED", name: "AP8-3 Penelope Pink" },
                    { hex: "#EEEEE7", name: "AP8-4 White Wing" },
                    { hex: "#ECE9E7", name: "AP8-5 Orchid Scent" },
                    { hex: "#EFEEEC", name: "AP8-6 Wisteria White" },
                    { hex: "#F0F5F2", name: "AP9-1 Violet Whisper" },
                    { hex: "#F9F8EA", name: "AP57-1 Ivory Too" },
                ]
            },
            {
                name: "Grises",
                tailwind: ["#94A2A3", ],
                variants: [
                    { hex: "#998A88", name: "AP44-6 Mt. Smokey" },
                    { hex: "#D7CFCB", name: "AP45-5 Evening Gray" },
                    { hex: "#CBC0BA", name: "AP46-1 Lilac Shadow " },
                    { hex: "#938883", name: "AP46-2 Beige Gray" },
                    { hex: "#B8AFAB", name: "AP46-5 Harrison Gray" },
                    { hex: "#DAD6D3", name: "AP46-6 Garden Dust" },
                    { hex: "#C8BEBA", name: "AP47-1 Silver Lilac" },
                    { hex: "#988D89", name: "AP47-2 Light Taupe" },
                    { hex: "#8F8B8A", name: "AP47-3 Ashwood " },
                    { hex: "#BAB3B0", name: "AP47-5 Outpost Gray" },
                    { hex: "#DFE0DB", name: "AP47-6 Silvertaupe" },
                    { hex: "#BFC0C1", name: "AP48-1 Cloud Mist" },
                    { hex: "#909091", name: "AP48-2 Gray Downing" },
                    { hex: "#636261", name: "AP48-3 Braintree Road" },
                    { hex: "#898A8B", name: "AP48-4 Turned Earth" },
                    { hex: "#B0B6B8", name: "AP48-5 Garden Path" },
                    { hex: "#C5CED0", name: "AP48-6 Pebblegrey" },
                    { hex: "#949EA4", name: "AP49-2 Graycloth" },
                    { hex: "#5D676C", name: "AP49-3 Granite Rock " },
                    { hex: "#8D979B", name: "AP49-4 Puritan Black" },
                    { hex: "#B5C0C4", name: "AP49-5 Old Lamppost" },
                    { hex: "#C5CFD0", name: "AP49-6 Gray Cotton" },
                    { hex: "#94A2A3", name: "AP50-2 Light Pewter" },
                    { hex: "#5F6C6D", name: "AP50-3 Smithy Tool" },
                    { hex: "#8E9C9C", name: "AP50-4 Trojan Gray " },
                    { hex: "#B2BFBD", name: "AP50-5 Whetstone" },
                    { hex: "#C5D0CE", name: "AP50-6 Weatherbelt" },
                    { hex: "#97A5A2", name: "AP51-2 Stilleto Gray" },
                    { hex: "#63716E", name: "AP51-3 Sentinel Gray" },
                    { hex: "#92988F", name: "AP51-4 Stoker Gray" },
                    { hex: "#B8BFB7", name: "AP51-5 Smokey Wings" },
                    { hex: "#E3E9E8", name: "AP51-6 Folkstone" },
                    { hex: "#C0C9CB", name: "AP52-1 Sea Salt" },
                    { hex: "#929CA0", name: "AP52-2 Quarry Pebble" },
                    { hex: "#5E676B", name: "AP52-3 Liberty Gray" },
                    { hex: "#889296", name: "AP52-4 Silhouette Gray" },
                    { hex: "#B1BBBF", name: "AP52-5 Weathervane" },
                    { hex: "#DBDED8", name: "AP52-6 Gray Mystic" },
                    { hex: "#BEC0BA", name: "AP53-2 Knight´s Armor" },
                    { hex: "#8D8B82", name: "AP53-3 Victorian Gray" },
                    { hex: "#A8AAA5", name: "AP53-4 Mysterious Gray" },
                    { hex: "#D0D3CD", name: "AP53-5 Volcanic Ash" },
                    { hex: "#EDF0EB", name: "AP53-6 Mature Gray" },
                    { hex: "#E3E6DF", name: "AP54-1 Gray Foam" },
                    { hex: "#B1B1A9", name: "AP54-2 Silver Coin" },
                    { hex: "#D4D5CE", name: "AP54-5 Pewter" },
                    { hex: "#E5E5DD", name: "AP54-6 Chinchilla" },
                    { hex: "#D4CFC1", name: "AP55-1 Warm Silver" },
                    { hex: "#EAE6D8", name: "AP55-6 Crushed Rock" },
                    { hex: "#E1DCCD", name: "AP56-1 Powderey" },
                    { hex: "#CDDDDF", name: "AP56-2 Birch Petina" },
                    { hex: "#BDD1D7", name: "AP128-1 Silver Skates " },
                    { hex: "#89A0AB", name: "AP128-2 Lake Stone" },
                    { hex: "#576E78", name: "AP128-3 Miner Gray" },
                    { hex: "#8899A0", name: "AP128-4 Stone Fence" },
                    { hex: "#AEBEC3", name: "AP128-5 Gray Knight " },
                    { hex: "#86A0B6", name: "AP128-6 Quaker Gray  " },
                    { hex: "#C5CBD6", name: "AP130-3 Gray Grape" },
                    { hex: "#3A4742", name: "AP134-2 Lilac Lace" },
                    { hex: "#2F3A3A", name: "AP171-5 Flit Black " },
                    { hex: "#998A88", name: "AP171-6 Black Night" },
                ]
            },
            {
                name: "Azules",
                tailwind: ["#70B0C9", ],
                variants: [
                    { hex: "#ECF1EF", name: "AP9-2 White Lilac" },
                    { hex: "#E8EDE8", name: "AP9-3 Gray Dew" },
                    { hex: "#E4EBEF", name: "AP9-4 Iris Tip" },
                    { hex: "#E8F1F3", name: "AP9-5 Velvet Touch" },
                    { hex: "#D6E8EE", name: "AP9-6 Shy Sky" },
                    { hex: "#ECFEFF", name: "AP10-1 Blue Trace" },
                    { hex: "#D4F1EE", name: "AP10-2 Hint Of Blue" },
                    { hex: "#D4F0EB", name: "AP10-3 Petite Blue" },
                    { hex: "#E0FBF5", name: "AP10-4 Summer Day" },
                    { hex: "#DFFAF4", name: "AP10-5 Ingenue" },
                    { hex: "#DDF6F1", name: "AP10-6 First Light" },
                    { hex: "#E8F8F4", name: "AP11-1 Blue Vision" },
                    { hex: "#F5FFFD", name: "AP11-2 Soothing Blue" },
                    { hex: "#E5F6F1", name: "AP11-3 Blue Essence" },
                    { hex: "#EFFFFA", name: "AP11-4 Laguna Mist" },
                    { hex: "#E4FCF0", name: "AP11-5 Clear Day" },
                    { hex: "#F2FFF9", name: "AP12-1 Mint Scent" },
                    { hex: "#D1DDEA", name: "AP17-6 Apparition" },
                    { hex: "#D0E2ED", name: "AP18-1 Veronica Petal" },
                    { hex: "#D4E5F0", name: "AP18-2 Phantom Violet" },
                    { hex: "#C6DEEF", name: "AP18-3 Sheer Scarf" },
                    { hex: "#C5DFED", name: "AP18-4 Silent Blue" },
                    { hex: "#B9DEEF", name: "AP18-5 Blue Tune" },
                    { hex: "#C0D5DC", name: "AP18-6 Moonless" },
                    { hex: "#B8D5E1", name: "AP19-1 Blue Dawn" },
                    { hex: "#C3DEE6", name: "AP19-2 Lunar Blue" },
                    { hex: "#CCE4EA", name: "AP19-3 Blue Gauze" },
                    { hex: "#B8E4EB", name: "AP19-4 Powdery" },
                    { hex: "#BEE8F0", name: "AP19-5 Blue Bubble" },
                    { hex: "#BDE6EA", name: "AP19-6 Star Twinkle" },
                    { hex: "#B7EAE6", name: "AP20-1 Cupid Green" },
                    { hex: "#B8EAE4", name: "AP20-2 Pale Cerulan" },
                    { hex: "#BCEFE1", name: "AP20-3 Blue Brush" },
                    { hex: "#C8F2E1", name: "AP20-4 Bluebird" },
                    { hex: "#7BCFBD", name: "AP71-5 Shallow Pool" },
                    { hex: "#A5E7D9", name: "AP71-6 Scuba Sea" },
                    { hex: "#C1ECE7", name: "AP72-1 Venus Light" },
                    { hex: "#B0EEE8", name: "AP72-2 Cool Wave" },
                    { hex: "#71D2D0", name: "AP72-3 Set Sail" },
                    { hex: "#16AEA4", name: "AP72-4 Aegean Sea" },
                    { hex: "#76CCC6", name: "AP72-5 River Walk" },
                    { hex: "#A0E0DA", name: "AP72-6 Cruising" },
                    { hex: "#C2EEE8", name: "AP73-1 Reflecting Green" },
                    { hex: "#AFEAEA", name: "AP73-2 Distant Blue" },
                    { hex: "#6BCFD2", name: "AP73-3 Persian Blue" },
                    { hex: "#15A7A9", name: "AP73-4 Turkish Tile" },
                    { hex: "#77C4C4", name: "AP73-5 Woven Blue" },
                    { hex: "#A0DDDB", name: "AP73-6 Smooth Way" },
                    { hex: "#C1ECF3", name: "AP74-1 Mermaid Flower" },
                    { hex: "#AFE6EE", name: "AP74-2 Blue Breeze" },
                    { hex: "#6EC9D9", name: "AP74-3 Engaging" },
                    { hex: "#18A1B2", name: "AP74-4 Ocean Calm" },
                    { hex: "#75BBCA", name: "AP74-5 Riverside Blue" },
                    { hex: "#9FD7E0", name: "AP74-6 Blue Note" },
                    { hex: "#BDE4EC", name: "AP75-1 Fragile Blue" },
                    { hex: "#ABE4F0", name: "AP75-2 Blue Puff" },
                    { hex: "#6CC5DB", name: "AP75-3 Blue Entry" },
                    { hex: "#089AB4", name: "AP75-4 Florence Blue" },
                    { hex: "#71B6C8", name: "AP75-5 Sensitive Blue" },
                    { hex: "#9DD1DD", name: "AP75-6 Blue Blanket" },
                    { hex: "#B3E0EA", name: "AP76-1 Harmonious" },
                    { hex: "#A6DFF1", name: "AP76-2 Winsome Blue" },
                    { hex: "#60BDDE", name: "AP76-3 Story Blue" },
                    { hex: "#0F92BA", name: "AP76-4 Fresh Blue" },
                    { hex: "#6BB3C4", name: "AP76-5 Cozy Blue" },
                    { hex: "#9ACFDC", name: "AP76-6 Blue Pillow" },
                    { hex: "#B5DFE5", name: "AP77-1 Bleu Night" },
                    { hex: "#B0E0EE", name: "AP77-2 Composed" },
                    { hex: "#70BFDF", name: "AP77-3 Blue Spell" },
                    { hex: "#2692B9", name: "AP77-4 Elation" },
                    { hex: "#70B0C9", name: "AP77-5 Blue Quilt" },
                    { hex: "#9ED1E2", name: "AP77-6 Blue Horizon" },
                    { hex: "#BCE8F4", name: "AP78-1 Heaven´s Gate" },
                    { hex: "#B2DEED", name: "AP78-2 Blue Drop" },
                    { hex: "#77C0DD", name: "AP78-3 Blue Music" },
                    { hex: "#2D91B7", name: "AP78-4 Clipper Blue" },
                    { hex: "#76B4CE", name: "AP78-5 Blue Repose" },
                    { hex: "#A6D3E2", name: "AP78-6 Blue Yonder" },
                    { hex: "#B9E0EB", name: "AP79-1 Tweendia Blue" },
                    { hex: "#B6E0EE", name: "AP79-2 Little Girl Blue" },
                    { hex: "#7ABEDD", name: "AP79-3 Joppa Blue" },
                    { hex: "#3890B6", name: "AP79-4 Blue Madonna" },
                    { hex: "#7EAEC4", name: "AP79-5 Blue Edge" },
                    { hex: "#A6CEDE", name: "AP79-6 Blue Strata" },
                    { hex: "#BCE1EB", name: "AP80-1 Early Day" },
                    { hex: "#B7E0EF", name: "AP80-2 Blue Odyssey" },
                    { hex: "#7FBBDA", name: "AP80-3 Kind Sky" },
                    { hex: "#468DB3", name: "AP80-4 Nautical Blue" },
                    { hex: "#7CA7BB", name: "AP80-5 Blue Shoal" },
                    { hex: "#A6C9D7", name: "AP80-6 Winter Day" },
                    { hex: "#C2E3EB", name: "AP81-1 Feeling Blue" },
                    { hex: "#B3D6E3", name: "AP81-2 Cool Morn" },
                    { hex: "#7CAEC6", name: "AP81-3 Blue Comfort" },
                    { hex: "#4A7D96", name: "AP81-4 Rainy Night" },
                    { hex: "#7DA4B7", name: "AP81-5 Rainy Morn" },
                    { hex: "#A4C4D3", name: "AP81-6 Blue Steam" },
                    { hex: "#B5E0EF", name: "AP82-1 Crystal Rain" },
                    { hex: "#A3D6EE", name: "AP82-2 Sky Blue" },
                    { hex: "#71B9DE", name: "AP82-3 Castaway Blue" },
                    { hex: "#2696D1", name: "AP82-4 True Blue" },
                    { hex: "#6DBEE8", name: "AP82-5 Cerulean" },
                    { hex: "#A9DEF2", name: "AP82-6 Bluet" },
                    { hex: "#C2E2F1", name: "AP83-1 Blue Wish" },
                    { hex: "#A4D2EB", name: "AP83-2 Parlor Blue" },
                    { hex: "#7AB2D8", name: "AP83-3 Peasant Blue" },
                    { hex: "#3A88C7", name: "AP83-4 Founder Blue" },
                    { hex: "#76B5E3", name: "AP83-5 Barbara Blue" },
                    { hex: "#B2DDF2", name: "AP83-6 Blue Lullaby" },
                    { hex: "#C6DCEE", name: "AP84-1 Blue Feather" },
                    { hex: "#ACCEE9", name: "AP84-2 Corner Cupboard" },
                    { hex: "#85B0D6", name: "AP84-3 Fresco Blue" },
                    { hex: "#4C82BC", name: "AP84-4 Blue Award" },
                    { hex: "#82B3E1", name: "AP84-5 Blue Emotion" },
                    { hex: "#BADAF0", name: "AP84-6 Blue Aura" },
                    { hex: "#D1E5F0", name: "AP85-1 High Up" },
                    { hex: "#B4CFE7", name: "AP85-2 Yearning" },
                    { hex: "#89ACD1", name: "AP85-3 Mysteria" },
                    { hex: "#587FB8", name: "AP85-4 Pharoah´s Purple" },
                    { hex: "#8CB2DE", name: "AP85-5 Blue Epic" },
                    { hex: "#C2DAEF", name: "AP85-6 Lilac Touch" },
                    { hex: "#C8DCEE", name: "AP86-1 Blue Phlox" },
                    { hex: "#B7CDE7", name: "AP86-2 Lilac Frost" },
                    { hex: "#92ACD1", name: "AP86-3 Sedona Shadow" },
                    { hex: "#5C7AB3", name: "AP86-4 Blue Triumph" },
                    { hex: "#93AFDC", name: "AP86-5 Spring Crocus" },
                    { hex: "#C6D8ED", name: "AP86-6 Cool Lilac" },
                    { hex: "#CDD9EB", name: "AP87-1 Lilac Whisper" },
                    { hex: "#BFCAE1", name: "AP87-2 Faded Violet" },
                    { hex: "#96A7CA", name: "AP87-3 Xerxes Blue" },
                    { hex: "#C9D5ED", name: "AP87-6 Royal Mist" },
                    { hex: "#D1EBDF", name: "AP117-1 Lake Alone" },
                    { hex: "#CDECE7", name: "AP118-1 Mystic Blue" },
                    { hex: "#C2E2D9", name: "AP118-2 Vantage View" },
                    { hex: "#C9EEEC", name: "AP119-1 Sea Nymph Green" },
                    { hex: "#BBE3E0", name: "AP119-2 Near Night" },
                    { hex: "#87BBB7", name: "AP119-3 Night Owl" },
                    { hex: "#508A86", name: "AP119-4 Blue Ridge" },
                    { hex: "#87B6B3", name: "AP119-5 Juniper Hedge" },
                    { hex: "#ACD2D1", name: "AP119-6 Conifer Silver" },
                    { hex: "#C4EFF2", name: "AP120-1 Sky Delight" },
                    { hex: "#B5E4E6", name: "AP120-2 Water Blue" },
                    { hex: "#7EC3C8", name: "AP120-3 Early Trek" },
                    { hex: "#439299", name: "AP120-4 Pueblo Blue" },
                    { hex: "#7FB6BD", name: "AP120-5 Crushed Bluestone" },
                    { hex: "#A9D4D7", name: "AP120-6 Smokey Blue" },
                    { hex: "#C3E9EB", name: "AP121-1 Dreaming Blue" },
                    { hex: "#B3E1E5", name: "AP121-2 Seascape" },
                    { hex: "#76B9C2", name: "AP121-3 Perry Blue" },
                    { hex: "#408792", name: "AP121-4 Peacock Blue" },
                    { hex: "#78ADB5", name: "AP121-5 Bay Blue" },
                    { hex: "#9FCCD3", name: "AP121-6 Sailing Water" },
                    { hex: "#BBE4ED", name: "AP122-1 Summer Ice" },
                    { hex: "#AFDDE4", name: "AP122-2 Veranda Blue" },
                    { hex: "#77BACA", name: "AP122-3 Blue Inlet" },
                    { hex: "#3C8798", name: "AP122-4 Italian Tile" },
                    { hex: "#77B0BC", name: "AP122-5 Summer Storm" },
                    { hex: "#A0D0D9", name: "AP122-6 Summer House Blue" },
                    { hex: "#B7DDE6", name: "AP123-1 Blue Genesis" },
                    { hex: "#AFDFEB", name: "AP123-2 Nice Day" },
                    { hex: "#73B8CE", name: "AP123-3 Voyager Sky" },
                    { hex: "#39879F", name: "AP123-4 Cover Blue" },
                    { hex: "#75AEC0", name: "AP123-5 Cloudy Sky" },
                    { hex: "#A0CEDA", name: "AP123-6 Park View" },
                    { hex: "#B5DDE8", name: "AP124-1 Cacti Stem" },
                    { hex: "#AEDDEC", name: "AP124-2 To Dream" },
                    { hex: "#6FB8D4", name: "AP124-3 Shipside Blue" },
                    { hex: "#368BA8", name: "AP124-4 Neptune" },
                    { hex: "#76AFC4", name: "AP124-5 Hampton Inn" },
                    { hex: "#A1CFDD", name: "AP124-6 Serene Blue" },
                    { hex: "#BCDEE9", name: "AP125-1 Blue Cooler" },
                    { hex: "#AED9E7", name: "AP125-2 Blue Glass" },
                    { hex: "#6EB5CF", name: "AP125-3 Blue Crock" },
                    { hex: "#3686A2", name: "AP125-4 Cool Trim" },
                    { hex: "#75B2C9", name: "AP125-5 Blue Button" },
                    { hex: "#A0CFDE", name: "AP125-6 Blue Dot" },
                    { hex: "#BBD8E1", name: "AP126-1 Dry Thistle" },
                    { hex: "#B0D7E3", name: "AP126-2 Blue Thoughts" },
                    { hex: "#77ACC1", name: "AP126-3 Breaking Blue" },
                    { hex: "#437B92", name: "AP126-4 Ruthsburg Blue" },
                    { hex: "#77A2B3", name: "AP126-5 Wesley Blue" },
                    { hex: "#A1C7D5", name: "AP126-6 Evening Shadow" },
                    { hex: "#B8D7E1", name: "AP127-1 Cozy Corner" },
                    { hex: "#B4D4E0", name: "AP127-2 Intimate Evening" },
                    { hex: "#8AAEBF", name: "AP127-3 Stoneware Blue" },
                    { hex: "#547788", name: "AP127-4  Vulcan Blue" },
                    { hex: "#86A2AE", name: "AP127-5 Newport Blue" },
                    { hex: "#AAC4CE", name: "AP127-6 Blue Country" },
                    { hex: "#C2DCEE", name: "AP129-1 Blue Saucer" },
                    { hex: "#ADC7DB", name: "AP129-2 Worn Blue Cloth" },
                    { hex: "#89A9C5", name: "AP129-3 State House Blue" },
                    { hex: "#54789C", name: "AP129-4 Duxbury Blue" },
                    { hex: "#88ADCD", name: "AP129-5 Northern Sky " },
                    { hex: "#C0D8EA", name: "AP129-6 May Iris" },
                    { hex: "#CDE0EB", name: "AP130-1 Cloud Wisp" },
                    { hex: "#ACC2D2", name: "AP130-2 Vineyard Shadow" },
                    { hex: "#546F89", name: "AP130-4 Blue Nocturne" },
                    { hex: "#89A6C0", name: "AP130-5 Blue Bramble" },
                    { hex: "#B8D1E2", name: "AP130-6 Pale Mom Sky" },
                    { hex: "#CEE1EF", name: "AP131-1 Violet Note" },
                    { hex: "#ADC5D8", name: "AP131-2 Sideboardr Trim" },
                    { hex: "#89A3BD", name: "AP131-3 Blue Sideboard" },
                    { hex: "#5A7595", name: "AP131-4 Senate Blue" },
                    { hex: "#8CA9C6", name: "AP131-5 Cottage Blue" },
                    { hex: "#BDD3E3", name: "AP131-6 Blue Thread" },
                    { hex: "#CCDEEC", name: "AP132-1 Ageratum Feather" },
                    { hex: "#B1C4D7", name: "AP132-2 Star Flower" },
                    { hex: "#8BA2BA", name: "AP132-3 Blue Wainscot" },
                    { hex: "#5D7799", name: "AP132-4 Tapestry Blue" },
                    { hex: "#83A6C9", name: "AP132-5 Brewster Blue" },
                    { hex: "#C4D6E6", name: "AP132-6 Washed Mitten" },
                    { hex: "#D0E1ED", name: "AP133-1 Sedum Flower" },
                    { hex: "#BBCDE0", name: "AP133-2 Lilac Sacet" },
                    { hex: "#96ADC9", name: "AP133-3 Pastoral Purple" },
                    { hex: "#607CAA", name: "AP133-4 Purple Edge" },
                    { hex: "#87ACD5", name: "AP133-5 Violet Veil" },
                    { hex: "#C6DBED", name: "AP133-6 Lilac Petal" },
                    { hex: "#CCD8E3", name: "AP134-1 Etheria Blue" },
                    { hex: "#4C526A", name: "AP158-2 Phoenician Purple" },
                    { hex: "#495273", name: "AP158-3 Soaring Blue" },
                    { hex: "#3F5173", name: "AP158-4 Blue Purple" },
                    { hex: "#3E4C6A", name: "AP158-5 Mountain Shadow" },
                    { hex: "#3E578E", name: "AP158-6 Crown Jewel" },
                    { hex: "#275589", name: "AP159-1 Tremont Blue" },
                    { hex: "#204A80", name: "AP159-2 Dynasty" },
                    { hex: "#30557B", name: "AP159-3 Blue Thunder" },
                    { hex: "#3C6BA6", name: "AP159-4 Blue Ribbon" },
                    { hex: "#105990", name: "AP159-5 Porcelain Blue" },
                    { hex: "#2B5676", name: "AP159-6 Seclusion Blue" },
                    { hex: "#2667A2", name: "AP160-1 Patriot Blue" },
                    { hex: "#0070AF", name: "AP160-2 Liberty Blue" },
                    { hex: "#25627F", name: "AP160-3 Ultra Blue" },
                    { hex: "#347789", name: "AP160-4 Dark Secret" },
                    { hex: "#008DAD", name: "AP160-5 Norse Blue" },
                    { hex: "#008BA8", name: "AP160-6 Blue Jewel" },
                    { hex: "#007A90", name: "AP161-1 Fantasy Blue" },
                    { hex: "#2A7D8E", name: "AP161-2 Dusky Blue" },
                    { hex: "#0F7887", name: "AP161-3 Huron Blue" },
                    { hex: "#008A9F", name: "AP161-4 Saxony Blue" },
                    { hex: "#2F454F", name: "AP171-3 Ebony Blue" },
                    { hex: "#37595C", name: "AP171-4 Tempest Sea" },
                ]
            },
            {
                name: "Amarillos y Naranjas",
                tailwind: ["#FFE447", "#FA9C45", ],
                variants: [
                    { hex: "#FFEEBB", name: "AP15-1 Whisper Yellow" },
                    { hex: "#FEF1C5", name: "AP15-2 Tiffany Powder" },
                    { hex: "#FFEFC8", name: "AP15-3 Star Magnolia " },
                    { hex: "#FEECC7", name: "AP15-4 Provicial Bisque" },
                    { hex: "#FEE9C5", name: "AP15-5 Delicate Peach" },
                    { hex: "#FDE1BB", name: "AP15-6 Paris Perfume " },
                    { hex: "#F5F9CA", name: "AP22-6 Lily Bud" },
                    { hex: "#FFFDCB", name: "AP58-1 Heath Yellow" },
                    { hex: "#FFFCBC", name: "AP58-2 Slight Embrace" },
                    { hex: "#FFF182", name: "AP58-3 Potentilla" },
                    { hex: "#FFE447", name: "AP58-4 Sun Miracle" },
                    { hex: "#FFEE77", name: "AP58-5 Yellow Pendant" },
                    { hex: "#FFF7A8", name: "AP58-6 Yellow Fragrance" },
                    { hex: "#FCF8CB", name: "AP59-1 Sun Screen" },
                    { hex: "#FCF5B5", name: "AP59-2 Lemon White" },
                    { hex: "#FFF289", name: "AP59-3 Chromatella" },
                    { hex: "#F7DA53", name: "AP59-4 Yellow Jasmine" },
                    { hex: "#FDEF91", name: "AP59-5 Feather Gold" },
                    { hex: "#FAF0AF", name: "AP59-6 Single Feather" },
                    { hex: "#FCF6C3", name: "AP60-1 Cream Sateen" },
                    { hex: "#FDF5B1", name: "AP60-2 Niblet" },
                    { hex: "#FCEA81", name: "AP60-3 Golden Ear" },
                    { hex: "#F1D450", name: "AP60-4 Evergold" },
                    { hex: "#F6E486", name: "AP60-5 Golden Rain" },
                    { hex: "#F9F1B6", name: "AP60-6 Downy Fluff" },
                    { hex: "#E8765E", name: "AP97-4 Koralle" },
                    { hex: "#FFE3B8", name: "AP98-1 Musing" },
                    { hex: "#FFD8A3", name: "AP98-2 Fruity Flavor " },
                    { hex: "#F9B578", name: "AP98-3 Buffy Orange" },
                    { hex: "#ED9150", name: "AP98-4 Autumn Blaze" },
                    { hex: "#FCC38B", name: "AP98-5 Spiced Orange" },
                    { hex: "#FFE6B6", name: "AP99-1 Feather Plume" },
                    { hex: "#FFDCA5", name: "AP99-2 Petite Peach" },
                    { hex: "#FBBF76", name: "AP99-3 Hillside Bloom" },
                    { hex: "#FA9C45", name: "AP99-4 Orange Beddar" },
                    { hex: "#FFC079", name: "AP99-5 Apricot Flower" },
                    { hex: "#FFE2B3", name: "AP99-6 Sweet Cream" },
                    { hex: "#FFE8B6", name: "AP100-1 Alcove Ivory" },
                    { hex: "#FFDDA2", name: "AP100-2 Wearm Cocoon" },
                    { hex: "#FAC573", name: "AP100-3 Granary Glow" },
                    { hex: "#FFA744", name: "AP100-4 Golden Charmer " },
                    { hex: "#FFC675", name: "AP100-5 Sun´s Enchantment" },
                    { hex: "#FFDBA1", name: "AP100-6 Summer´s Blanket" },
                    { hex: "#FFEAB6", name: "AP101-1 Yellow Glove" },
                    { hex: "#FFE2A1", name: "AP101-2 Melted Butter " },
                    { hex: "#FFCF75", name: "AP101-3 Goldsmith" },
                    { hex: "#FFAE37", name: "AP101-4 Field Daisy" },
                    { hex: "#FFC970", name: "AP101-5 Daffodil" },
                    { hex: "#FFE4AE", name: "AP101-6 Warm Smile" },
                    { hex: "#FFEBB6", name: "AP102-1 Palest Glow" },
                    { hex: "#FFE1A3", name: "AP102-2 Sun Drenched " },
                    { hex: "#FCCD70", name: "AP102-3 Rock Alyssum" },
                    { hex: "#FFB331", name: "AP102-4 Marsh " },
                    { hex: "#FFCF6D", name: "AP102-5 Yellow Destiny" },
                    { hex: "#FFE2A3", name: "AP102-6 Yellow Pinafore" },
                    { hex: "#FFECB1", name: "AP103-1 Amber Light " },
                    { hex: "#FFE7A2", name: "AP103-2 Desert  Breeze" },
                    { hex: "#FFD472", name: "AP103-3 Gold Shadow" },
                    { hex: "#FFBD30", name: "AP103-4 Golden Dorne " },
                    { hex: "#FFD46E", name: "AP103-5 Desert Fire" },
                    { hex: "#FFE9AB", name: "AP103-6 Gold Dust" },
                    { hex: "#FFF1B8", name: "AP104-1 Lidians Apron" },
                    { hex: "#FFEBA7", name: "AP104-2 Spinnning Silk " },
                    { hex: "#FFD978", name: "AP104-3 Crocus Yellow " },
                    { hex: "#FFC736", name: "AP104-4 Buttercup Bouquet" },
                    { hex: "#FFDC77", name: "AP104-5 Sweet Yellow" },
                    { hex: "#FFF0B0", name: "AP104-6 Softly Lit " },
                    { hex: "#FDF9C1", name: "AP105-1 Daisy Petal " },
                    { hex: "#FDF4B1", name: "AP105-2 Filtered Light " },
                    { hex: "#FFE981", name: "AP105-3 Glory Yellow" },
                    { hex: "#FFD738", name: "AP105-4 Sassy Yellow" },
                    { hex: "#FFE981", name: "AP105-5 Sunnyside Lane" },
                    { hex: "#FFF6B9", name: "AP105-6 Sunny Ivory " },
                    { hex: "#F9F5D6", name: "AP106-1 Ivory Porcelain" },
                    { hex: "#F3EDC9", name: "AP106-2 Creek Sand" },
                    { hex: "#F2EEC9", name: "AP107-1 Transluscent " },
                    { hex: "#F0EAC2", name: "AP107-2 Flaxen" },
                    { hex: "#DBD097", name: "AP107-3 Bleached Wool" },
                    { hex: "#FBF5CD", name: "AP108-1 Tapioca" },
                    { hex: "#F8F0BC", name: "AP108-2 Nutmeats" },
                    { hex: "#EAD88C", name: "AP108-3 Dry Bamboo" },
                    { hex: "#F9F6C9", name: "AP109-1 Evasive Yellow" },
                    { hex: "#F8F4C9", name: "AP110-1 Wafting Pollen" },
                    { hex: "#F2EEB5", name: "AP110-2 Sun Dried Stem " },
                    { hex: "#EAE18A", name: "AP110-3 Yellowed Leaf" },
                    { hex: "#FEE6BB", name: "AP149-1Crepe de Chine " },
                    { hex: "#FBE1B5", name: "AP149-6 Pearl Inlay" },
                    { hex: "#FEE9BB", name: "AP150-1 Sheer Chiffon " },
                    { hex: "#F1C67E", name: "AP150-5 Coachlight" },
                    { hex: "#F9EECE", name: "AP152-1 Perfumed Powder " },
                    { hex: "#ECD04C", name: "AP153-1 Yellow Cluster" },
                    { hex: "#FADB3B", name: "AP153-2 Sunray" },
                    { hex: "#FEC221", name: "AP153-3 Meadow Daisy" },
                    { hex: "#FFB613", name: "AP153-4 All Gold" },
                    { hex: "#ED8E20", name: "AP153-5 Coronette Orange" },
                    { hex: "#E2752E", name: "AP153-6 Orange Torch" },
                    { hex: "#CB713F", name: "AP155-1 Tigerstripe" },
                    { hex: "#DB5D3D", name: "AP155-2 Orange Soverign" },
                    { hex: "#A54C2E", name: "AP155-3 Glowing Ember" },
                ]
            },
            {
                name: "Rojos, Magentas y Rosas",
                tailwind: ["#E27367", "#CBC7E0", "#E2A3CC", ],
                variants: [
                    { hex: "#F8D7C8", name: "AP16-1 Pretty Dawn" },
                    { hex: "#F9D2D0", name: "AP16-2 Rose Breath" },
                    { hex: "#F8DDDB", name: "AP16-3 Pink Camellias" },
                    { hex: "#F8D5CF", name: "AP16-4 Timeless Pink" },
                    { hex: "#F8D7D9", name: "AP16-5 Fragile Pink" },
                    { hex: "#F5CED3", name: "AP16-6 Rose Sachet" },
                    { hex: "#FAD5DA", name: "AP17-1 First Peony" },
                    { hex: "#F8DDE6", name: "AP17-2 Privacy Pink" },
                    { hex: "#F2E0E8", name: "AP17-3 Lavender Posy" },
                    { hex: "#F1E8EF", name: "AP17-4 Violet Illusion" },
                    { hex: "#E8E6EF", name: "AP17-5 Demure" },
                    { hex: "#F9E2CA", name: "AP35-1 Fan Tan" },
                    { hex: "#EECDB3", name: "AP35-2 Cedar Scent" },
                    { hex: "#FADDC5", name: "AP36-1 Boutique Pink" },
                    { hex: "#E4C3AC", name: "AP36-2 Bleached Leather" },
                    { hex: "#EEC4A9", name: "AP37-2 Vessel Chiop" },
                    { hex: "#EED1C2", name: "AP38-1 Pink Blush" },
                    { hex: "#E7C1B0", name: "AP38-2 Sampler Stitch" },
                    { hex: "#F3DFD4", name: "AP40-1 Pink Cream" },
                    { hex: "#E5D1C6", name: "AP41-1 Pink Romance" },
                    { hex: "#D5BBB2", name: "AP42-2 Olde Rose" },
                    { hex: "#EEE2E0", name: "AP43-1 Dusty Rose " },
                    { hex: "#E4D2D5", name: "AP44-1 Pink Essence" },
                    { hex: "#D1C1C2", name: "AP44-2 Mountain Haze" },
                    { hex: "#9A8D90", name: "AP44-5 Heatherstone" },
                    { hex: "#BEB3B4", name: "AP45-6 Purple Mauve" },
                    { hex: "#6676AD", name: "AP87-4 Purple Empire " },
                    { hex: "#99AAD7", name: "AP87-5 Lady Di" },
                    { hex: "#E0DDEC", name: "AP88-1 Pale Pansy" },
                    { hex: "#CBC7E0", name: "AP88-2 Heather Bunch " },
                    { hex: "#A7A5CA", name: "AP88-3 Canyon Cloud" },
                    { hex: "#7C72A5", name: "AP88-4 Prophetic Purple" },
                    { hex: "#AEA8D4", name: "AP88-5 Lavender Print" },
                    { hex: "#D5D3E8", name: "AP88-6 Monet Lavender " },
                    { hex: "#E5DEEB", name: "AP89-1 Snowbell " },
                    { hex: "#D8CEE4", name: "AP89-2 Violet Petal" },
                    { hex: "#B6ABCC", name: "AP89-3 Ophelia Violet" },
                    { hex: "#947BAD", name: "AP89-4 Dauphine Red" },
                    { hex: "#C2B0D7", name: "AP89-5 Bouquet Violet" },
                    { hex: "#E6D8EA", name: "AP89-6 Ashley Pink " },
                    { hex: "#F1D6E5", name: "AP90-1 Pink Overlay" },
                    { hex: "#E9C6DB", name: "AP90-2 Single Petal" },
                    { hex: "#D8A3C4", name: "AP90-3 Cerise Pink " },
                    { hex: "#C56F9C", name: "AP90-4 Fushia Kiss" },
                    { hex: "#E2A3CC", name: "AP90-5 Trailing Pink " },
                    { hex: "#F3D0E5", name: "AP90-6 Warley Rose" },
                    { hex: "#F5D4E0", name: "AP91-1 Cyclamen Pink" },
                    { hex: "#EEC5D4", name: "AP91-2 Pink Bells " },
                    { hex: "#DEA3BC", name: "AP91-3 Pink Joy" },
                    { hex: "#CB6C8D", name: "AP91-4 Exotic Bloom" },
                    { hex: "#E9A3BF", name: "AP91-5 Alba Rose " },
                    { hex: "#F8D0DF", name: "AP91-6 Rosy Cushion" },
                    { hex: "#F9DBE1", name: "AP92-1 Pink Memories" },
                    { hex: "#EDBDC9", name: "AP92-2 Tiny Bud" },
                    { hex: "#D599AA", name: "AP92-3 Rosy Pink" },
                    { hex: "#D56980", name: "AP92-4 Alpine Pink" },
                    { hex: "#EEA2B6", name: "AP92-5 Peaking Pink" },
                    { hex: "#FAD0D9", name: "AP92-6 Ballerina Slipper" },
                    { hex: "#FBDEE2", name: "AP93-1 Rose Blush" },
                    { hex: "#F5C4CE", name: "AP93-2 Pomponette" },
                    { hex: "#E1A1AD", name: "AP93-3 Rose Taffeta" },
                    { hex: "#DC6E7D", name: "AP93-4 Perky Plume" },
                    { hex: "#F1A2B2", name: "AP93-5 Pink Crown" },
                    { hex: "#FACED6", name: "AP93-6 Wisely Pink" },
                    { hex: "#F9D4DA", name: "AP94-1 Grandma´s" },
                    { hex: "#F8C6CE", name: "AP94-2 Pink Rosy " },
                    { hex: "#E5A1AC", name: "AP94-3 Alyssum Wonder" },
                    { hex: "#DF6F7B", name: "AP94-4 Zinnie Scarlet" },
                    { hex: "#F7A2AF", name: "AP94-5 Zinnia Ruffles" },
                    { hex: "#FBCED5", name: "AP94-6 Zinnia Scent" },
                    { hex: "#F8D9DD", name: "AP95-1 Rose Thought" },
                    { hex: "#F6C5C6", name: "AP95-2 Slim Pink" },
                    { hex: "#E6A0A0", name: "AP95-3 Novette" },
                    { hex: "#E4706B", name: "AP95-4 Coral Expression" },
                    { hex: "#F5A3A3", name: "AP95-5 Impatiens Pink" },
                    { hex: "#FCCFD0", name: "AP95-6 Astilbe Venus " },
                    { hex: "#FADBD0", name: "AP96-1 Fairy Breath" },
                    { hex: "#F9CCC3", name: "AP96-2 Bow Bells" },
                    { hex: "#E5A19C", name: "AP96-3 Colonial Rose" },
                    { hex: "#E27367", name: "AP96-4 Fire Princess" },
                    { hex: "#F7A39E", name: "AP96-5 Strawberry Ice" },
                    { hex: "#FCD0CB", name: "AP96-6 Pink Geranium" },
                    { hex: "#FBD7C8", name: "AP97-1 Magnolia Blossom" },
                    { hex: "#F9CABA", name: "AP97-2 Daydawn" },
                    { hex: "#EDA794", name: "AP97-3 Cinnarose" },
                    { hex: "#F9A793", name: "AP97-5 Coralina" },
                    { hex: "#FDD3C6", name: "AP97-6 Spring Song" },
                    { hex: "#FFDCB5", name: "AP98-6 Peachy Pink" },
                    { hex: "#9CA4BA", name: "AP134-3 Faded Lilac " },
                    { hex: "#677AA0", name: "AP134-4 Poet´s Purple" },
                    { hex: "#98ABC6", name: "AP134-5 Purple Haze " },
                    { hex: "#BDCADB", name: "AP134-6 Violet Dust " },
                    { hex: "#D8D7E9", name: "AP135-1 Dawn Glow" },
                    { hex: "#C0C4D8", name: "AP135-2 Heather Ashes" },
                    { hex: "#A3A9C3", name: "AP135-3  Crused Heather " },
                    { hex: "#7D7BA4", name: "AP135-4 Ruling Royalty" },
                    { hex: "#ADAFCE", name: "AP135-5 Purple Heather" },
                    { hex: "#D5D7E7", name: "AP135-6 Heather Spray" },
                    { hex: "#E2D9E7", name: "AP136-1 Bells of Holland" },
                    { hex: "#CBC4DA", name: "AP136-2 Plum Frost" },
                    { hex: "#ACA4BF", name: "AP136-3 Plum Jam" },
                    { hex: "#817094", name: "AP136-4 Pickled Plum" },
                    { hex: "#B0A5C6", name: "AP136-5 Plum Sparkle" },
                    { hex: "#DCD3E5", name: "AP136-6 Plum Pink " },
                    { hex: "#E9E3ED", name: "AP137-1 Sheer Lilac" },
                    { hex: "#D0C2D7", name: "AP137-2 Chata Phlox" },
                    { hex: "#AB9CB7", name: "AP137-3 Lazy Phlox" },
                    { hex: "#8D6C95", name: "AP137-4 Wild Iris" },
                    { hex: "#C1A3C7", name: "AP137-5 Creeping Phlox" },
                    { hex: "#DFCEE0", name: "AP137-6 Phlox Petal " },
                    { hex: "#EEDAE7", name: "AP138-1 Iris Pink" },
                    { hex: "#D9C3D7", name: "AP138-2 Aster Petal " },
                    { hex: "#B699B2", name: "AP138-3 Sonia Mauve " },
                    { hex: "#A16C8D", name: "AP138-4 Pike´s Pink " },
                    { hex: "#CB9FBC", name: "AP138-5 Majory Phlox" },
                    { hex: "#E8CBDB", name: "AP138-6 Viola Phlox" },
                    { hex: "#F7D8DF", name: "AP139-1 Early Pink" },
                    { hex: "#E0BEC7", name: "AP139-2 Fallen Petal" },
                    { hex: "#C999A5", name: "AP139-3 Brushed Rose " },
                    { hex: "#AE6D83", name: "AP139-4 Rose Velvet " },
                    { hex: "#D19DB3", name: "AP139-5 Fairy Lights " },
                    { hex: "#F0CEDB", name: "AP139-6 Tickle Pink " },
                    { hex: "#FADADF", name: "AP140-1 Pink Bonnet" },
                    { hex: "#E1B8BD", name: "AP140-2 Floating Petal" },
                    { hex: "#C2929A", name: "AP140-3 Frosted Rose" },
                    { hex: "#AF6269", name: "AP140-4 Remember Rose" },
                    { hex: "#D4979E", name: "AP140-5 Miniature Rose" },
                    { hex: "#F3C7CC", name: "AP140-6 Rose Shade" },
                    { hex: "#F5D1D2", name: "AP141-1 Pink Rosette " },
                    { hex: "#D8B6B7", name: "AP141-2 Cherry Ashes " },
                    { hex: "#BD9296", name: "AP141-3 Bronze Cherry" },
                    { hex: "#B66766", name: "AP141-4 Inca Red" },
                    { hex: "#D79497", name: "AP141-5 Hill Cherry " },
                    { hex: "#F0C4C6", name: "AP141-6 Cherry Pink" },
                    { hex: "#F7CBC5", name: "AP142-1 Sarah´s Sash" },
                    { hex: "#D8ACA8", name: "AP142-2 Evening Rose" },
                    { hex: "#B98682", name: "AP142-3 Chateau Rose" },
                    { hex: "#AA5D53", name: "AP142-4 Pionner Red " },
                    { hex: "#CE8883", name: "AP142-5 Vintage Rose " },
                    { hex: "#EDBBB6", name: "AP142-6 Mastha´s Pink " },
                    { hex: "#FAD7C3", name: "AP143-1 Infant Smile " },
                    { hex: "#DCB1A0", name: "AP143-2 Sierra Dust " },
                    { hex: "#C18B79", name: "AP143-3 Terra Earth" },
                    { hex: "#AD634D", name: "AP143-4 Terracota" },
                    { hex: "#D28F7A", name: "AP143-5 Copperleaf" },
                    { hex: "#EDBCAB", name: "AP143-6 Crushed Clay " },
                    { hex: "#F7D3C3", name: "AP144-1 Paper Pink " },
                    { hex: "#D5A498", name: "AP144-2 Berry Wine " },
                    { hex: "#B47B6D", name: "AP144-3 Muddled Berry" },
                    { hex: "#A75B47", name: "AP144-4 Cactus Berry" },
                    { hex: "#C88070", name: "AP144-5 Wintersweet Berry" },
                    { hex: "#E6B0A2", name: "AP144-6 Victorian Peach " },
                    { hex: "#FCDBC3", name: "AP145-1 Avant Garde " },
                    { hex: "#ECB59C", name: "AP145-2 Clay Brushed " },
                    { hex: "#D38F72", name: "AP145-3 Madras Rose" },
                    { hex: "#BD6F52", name: "AP145-4 Aztec" },
                    { hex: "#DE9D81", name: "AP145-5 Cracked Shell" },
                    { hex: "#F5C9B3", name: "AP145-6 Pueblo Peach" },
                    { hex: "#FCDABB", name: "AP146-1 So Dainty" },
                    { hex: "#F6C2A1", name: "AP146-2 Copper Dust " },
                    { hex: "#E29A72", name: "AP146-3 Sedona Stone " },
                    { hex: "#F8CDB3", name: "AP146-6  Westwind Dust" },
                    { hex: "#FEE0C5", name: "AP147-1 Lalique Peach " },
                    { hex: "#F7C49F", name: "AP147-2 Prairie Peach" },
                    { hex: "#FBD3B1", name: "AP147-6 Terra Peach " },
                    { hex: "#FEDEBB", name: "AP148-1 Tea Gown " },
                    { hex: "#F9CBA3", name: "AP148-2 Caramel Cream" },
                    { hex: "#FCDBB3", name: "AP148-6 Weak Tea" },
                    { hex: "#C54637", name: "AP156-1 Sashay Red" },
                    { hex: "#B24032", name: "AP156-2 Cotillion Red" },
                    { hex: "#B23D3D", name: "AP156-3 Knockout Red" },
                    { hex: "#773C3D", name: "AP156-4 Carriage Red" },
                    { hex: "#A83E4D", name: "AP156-5 Drama Red" },
                    { hex: "#924353", name: "AP156-6 Keepsake Red" },
                    { hex: "#B3486B", name: "AP157-1 Fascination" },
                    { hex: "#87435E", name: "AP157-2 English Rosa" },
                    { hex: "#6F4961", name: "AP157-3 Full Wine " },
                    { hex: "#6C5476", name: "AP157-4 Purple Comet" },
                    { hex: "#835B8A", name: "AP157-5 Paradise Bird" },
                    { hex: "#56588A", name: "AP157-6 Sultan Blue" },
                    { hex: "#616298", name: "AP158-1 Purple Tryst " },
                    { hex: "#554B5A", name: "AP171-1 Perfect Plum" },
                    { hex: "#594258", name: "AP171-2 Red Purple " },

                ]
            },
            {
                name: "Verdes",
                tailwind: ["#80B93E", ],
                variants: [
                    { hex: "#E1F3E5", name: "AP11-6 Wafting Wave" },
                    { hex: "#E7F6E6", name: "AP12-2 Aerial" },
                    { hex: "#F4FFF5", name: "AP12-3 Cool Hint" },
                    { hex: "#EAF5E9", name: "AP12-4 Silver Drop" },
                    { hex: "#ECF8EA", name: "AP12-5 Sea Breeze" },
                    { hex: "#E4F2E1", name: "AP12-6 Dewkiss" },
                    { hex: "#E6F5DF", name: "AP13-1 Little Falls" },
                    { hex: "#F3FEE8", name: "AP13-2 Green Whimsey" },
                    { hex: "#E9EFDF", name: "AP13-3 Evening Breeze" },
                    { hex: "#F2FBE4", name: "AP13-4 Clover Petal" },
                    { hex: "#F6FCED", name: "AP13-5 Gardenia" },
                    { hex: "#E6F0DC", name: "AP13-6 Rusting Leaf" },
                    { hex: "#F4F8EF", name: "AP14-1 Reserved White" },
                    { hex: "#F1F4EA", name: "AP14-2 Ash White" },
                    { hex: "#F8FAE8", name: "AP14-3 Peaceful White" },
                    { hex: "#F4F7E8", name: "AP14-4 Walden White " },
                    { hex: "#EDEDDC", name: "AP14-5 Eggshell" },
                    { hex: "#F8F6DD", name: "AP14-6 Beeswax" },
                    { hex: "#D5F0E1", name: "AP20-5 Alpine Echo" },
                    { hex: "#D3F2D2", name: "AP20-6 Sweet Mint" },
                    { hex: "#D7EEDB", name: "AP21-1 Leisure Lake " },
                    { hex: "#D5EFCB", name: "AP21-2 Green Myth" },
                    { hex: "#E3F5D5", name: "AP21-3 Pine Scent" },
                    { hex: "#E3F5D9", name: "AP21-4 Green Dash" },
                    { hex: "#E9F7D8", name: "AP21-5 Spring Cut" },
                    { hex: "#EAF5DC", name: "AP21-6 Tumbling Water" },
                    { hex: "#E7F4CD", name: "AP22-1 Dimity Green" },
                    { hex: "#ECFBD7", name: "AP22-2 Barely Open" },
                    { hex: "#EDF8C5", name: "AP22-3 Early Sprout" },
                    { hex: "#EEF8C7", name: "AP22-4 Calm Spirit" },
                    { hex: "#EEF6D4", name: "AP22-5 Whispering Willow" },
                    { hex: "#F2F5E2", name: "AP23-1 Victorian Parlor" },
                    { hex: "#DFE2C3", name: "AP23-2 Heart of Palm" },
                    { hex: "#B3B58F", name: "AP23-3 Asparagus" },
                    { hex: "#8E8E61", name: "AP23-4 Morning Moss" },
                    { hex: "#A0A074", name: "AP23-5 Cream of Broccoli" },
                    { hex: "#C9C9A6", name: "AP23-6 Pale Artichoke" },
                    { hex: "#EBEAD2", name: "AP24-1 Versatile Neutral" },
                    { hex: "#DFDEC3", name: "AP24-2 Light Sage" },
                    { hex: "#C2BF99", name: "AP24-3 Gazebo" },
                    { hex: "#9B9565", name: "AP24-4 Grecian Olive" },
                    { hex: "#ACA675", name: "AP24-5 Botanical Green" },
                    { hex: "#D4D1B0", name: "AP24-6 Wise Sage" },
                    { hex: "#EAE8CF", name: "AP25-1 Green Veil" },
                    { hex: "#E3E1C7", name: "AP25-2 Eco Tint" },
                    { hex: "#C1BC9D", name: "AP25-3 Green Shade" },
                    { hex: "#9E9468", name: "AP25-4 Khaki Green" },
                    { hex: "#ACA37C", name: "AP25-5 Jungle Song" },
                    { hex: "#D3D0B3", name: "AP25-6 Misty Shadow" },
                    { hex: "#E9EFED", name: "AP49-1 Jane´s Gray" },
                    { hex: "#DBE6E3", name: "AP50-1 Ocean Crest" },
                    { hex: "#D8E1DD", name: "AP51-1 White Whale" },
                    { hex: "#E7EAE1", name: "AP53-1 White Castle" },
                    { hex: "#F6F9CA", name: "AP61-1 Lime Bubble" },
                    { hex: "#ECF2AF", name: "AP61-2 Delicate Spikes" },
                    { hex: "#EEEE91", name: "AP61-3 Yellow Grass" },
                    { hex: "#D7D955", name: "AP61-4 Chartreuse" },
                    { hex: "#E4E682", name: "AP61-5 Spiney Green" },
                    { hex: "#ECF3BA", name: "AP61-6 Fern Tip" },
                    { hex: "#F1F7C4", name: "AP62-1 Light Leaf" },
                    { hex: "#EEF7B5", name: "AP62-2 Sheer Green" },
                    { hex: "#E3F096", name: "AP62-3 Young Shoot" },
                    { hex: "#C8DD5D", name: "AP62-4 Spring Vigor" },
                    { hex: "#D4E288", name: "AP62-5 Villa Green" },
                    { hex: "#E5F1B5", name: "AP62-6 Elusive Green" },
                    { hex: "#F0F6CD", name: "AP63-1 Transition Green" },
                    { hex: "#E8F1B0", name: "AP63-2 Lightly Green" },
                    { hex: "#D6E991", name: "AP63-3 Greensheen" },
                    { hex: "#B8D15E", name: "AP63-4 Lilting Green" },
                    { hex: "#CFE28C", name: "AP63-5 Limeburst" },
                    { hex: "#E3F1B5", name: "AP63-6 Tiny Leaf" },
                    { hex: "#EDF9CB", name: "AP64-1 Greenlet" },
                    { hex: "#E2F6C1", name: "AP64-2 Pale Parsnip" },
                    { hex: "#CFE895", name: "AP64-3 Parsnip" },
                    { hex: "#A7CE5B", name: "AP64-4 Green Willow" },
                    { hex: "#CADC94", name: "AP64-5 Willow Wisp" },
                    { hex: "#E3F2BC", name: "AP64-6 Willow Stem" },
                    { hex: "#E7F9CC", name: "AP65-1 Green Tinge" },
                    { hex: "#E3F7C4", name: "AP65-2 Apple Cut" },
                    { hex: "#C3E995", name: "AP65-3 Lime Freeze" },
                    { hex: "#96CD5F", name: "AP65-4 Frolic Green" },
                    { hex: "#C1DF93", name: "AP65-5 Grass Cut" },
                    { hex: "#DBF2BC", name: "AP65-6 Leaflet" },
                    { hex: "#E0F6CF", name: "AP66-1 Subtle Touch" },
                    { hex: "#DAF6C7", name: "AP66-2 Kwi Squeeze" },
                    { hex: "#B3E599", name: "AP66-3 Kiwi Cut" },
                    { hex: "#83C663", name: "AP66-4 Kiwi" },
                    { hex: "#B5D998", name: "AP66-5 Shallot Shoot" },
                    { hex: "#CFEBBD", name: "AP66-6 Shallot Peel" },
                    { hex: "#DCF5CF", name: "AP67-1 Gentle Rain" },
                    { hex: "#DAF7CA", name: "AP67-2 Jasmine Scent" },
                    { hex: "#ABE19A", name: "AP67-3 Jasmine Leaf" },
                    { hex: "#7DC567", name: "AP67-4 Summer Field" },
                    { hex: "#AFD69A", name: "AP67-5 Slender Stem" },
                    { hex: "#CDEAC0", name: "AP67-6 Clear Pond" },
                    { hex: "#DDF4D0", name: "AP68-1 Green Touch" },
                    { hex: "#D0EDC6", name: "AP68-2 Mild Mint" },
                    { hex: "#A1DDA8", name: "AP68-3 Surrey Green" },
                    { hex: "#68B96F", name: "AP68-4 Beanstalk" },
                    { hex: "#A1CD95", name: "AP68-5 Painted Fern" },
                    { hex: "#C3E3BA", name: "AP68-6 Fern Wilt" },
                    { hex: "#CAEED3", name: "AP69-1 Filtered Green " },
                    { hex: "#C7F0D3", name: "AP69-2 Amenity" },
                    { hex: "#94DAAE", name: "AP69-3 Restful Green" },
                    { hex: "#59B579", name: "AP69-4 Green Fortune" },
                    { hex: "#98CFA9", name: "AP69-5 Spun Green " },
                    { hex: "#B8E4C6", name: "AP69-6 Party Mint" },
                    { hex: "#C8F1E1", name: "AP70-1 Lolita Green" },
                    { hex: "#BAF1DE", name: "AP70-2 Crisp Green" },
                    { hex: "#83DAC0", name: "AP70-3 Aqua Glass" },
                    { hex: "#4AB492", name: "AP70-4 Turquoise Beads" },
                    { hex: "#88CDB7", name: "AP70-5 Shalimar" },
                    { hex: "#A6DFCD", name: "AP70-6 Falling Water" },
                    { hex: "#BEEDDB", name: "AP71-1 Nile Mist " },
                    { hex: "#B2F1E3", name: "AP71-2 Spring Splash" },
                    { hex: "#73DBC8", name: "AP71-3 Poolside" },
                    { hex: "#1BB99E", name: "AP71-4 Paradise Waters" },
                    { hex: "#A79A65", name: "AP106-4 Sandle Tan" },
                    { hex: "#D1C89C", name: "AP106-5 Broadcloth" },
                    { hex: "#E2DCB7", name: "AP106-6 Cotton Canvans" },
                    { hex: "#B5A663", name: "AP107-4 Golden Sage" },
                    { hex: "#F0EDC2", name: "AP109-2 Glinted White " },
                    { hex: "#E2DA8E", name: "AP109-3 Dried Palm" },
                    { hex: "#C0B15C", name: "AP109-4 Winter Moss" },
                    { hex: "#DED591", name: "AP109-5 Moss Print" },
                    { hex: "#EEE8B4", name: "AP109-6 Crushed Moss" },
                    { hex: "#B7B256", name: "AP110-4 Green Shoot" },
                    { hex: "#D2CC8B", name: "AP110-5 Celery Seed" },
                    { hex: "#E9E4B6", name: "AP110-6 Celery Powder" },
                    { hex: "#F4F6CC", name: "AP111-1 Cloud Grass" },
                    { hex: "#EBF1C4", name: "AP111-2 Clover Tip" },
                    { hex: "#D8DA94", name: "AP111-3 Grazing Field " },
                    { hex: "#B1B35C", name: "AP111-4 Shaded Green" },
                    { hex: "#CDCD92", name: "AP111-5 Hiking Path" },
                    { hex: "#E2E5B9", name: "AP111-6 Puddle" },
                    { hex: "#EFF6D1", name: "AP112-1 Willow Wind" },
                    { hex: "#E9F1C3", name: "AP112-2 Spring Kissed" },
                    { hex: "#CFDA8D", name: "AP112-3 Creeping Willow " },
                    { hex: "#A3B459", name: "AP112-4 Willow Branch " },
                    { hex: "#C9CE90", name: "AP112-5 Light Lichen" },
                    { hex: "#E3EABA", name: "AP112-6 Hidden Green " },
                    { hex: "#EBF7D6", name: "AP113-1 Obscure Green " },
                    { hex: "#E0F1CA", name: "AP113-2 White Fern" },
                    { hex: "#BED598", name: "AP113-3 April Borne" },
                    { hex: "#92AF64", name: "AP113-4 Painter´s Leaf" },
                    { hex: "#B1CF95", name: "AP113-5 Lily Stem" },
                    { hex: "#CBE4B7", name: "AP113-6 Little Little" },
                    { hex: "#DBF2CD", name: "AP114-1 Green Chiffon" },
                    { hex: "#D6EEC6", name: "AP114-2 Wing Flutter" },
                    { hex: "#B2D198", name: "AP114-3 Single Blade" },
                    { hex: "#7AA362", name: "AP114-4 Green Pod" },
                    { hex: "#A7C295", name: "AP114-5 Green Trail " },
                    { hex: "#C5DBB9", name: "AP114-6 Trail Print" },
                    { hex: "#DCEFD4", name: "AP115-1 Green Star" },
                    { hex: "#D3E8CE", name: "AP115-2 Glased Green" },
                    { hex: "#A8C8A0", name: "AP115-3 Turf " },
                    { hex: "#74996B", name: "AP115-4 Savin Hill " },
                    { hex: "#A3BF9F", name: "AP115-5 Cave Creek" },
                    { hex: "#C2D9BE", name: "AP115-6 Creek Bed" },
                    { hex: "#D8EFDE", name: "AP116-1 Teardrop " },
                    { hex: "#CDE6D0", name: "AP116-2 Pine Bud" },
                    { hex: "#A1C3A3", name: "AP116-3 Jasper Green" },
                    { hex: "#6F9670", name: "AP116-4 Terrestrial Green " },
                    { hex: "#9DBCA0", name: "AP116-5 Gradwyne Green " },
                    { hex: "#C2DBC4", name: "AP116-6 Washed Needles" },
                    { hex: "#C6E3D7", name: "AP117-2 Flowing Green " },
                    { hex: "#96BEAD", name: "AP117-3 Medford Green" },
                    { hex: "#608C78", name: "AP117-4 Trimmountain Green" },
                    { hex: "#93B8A9", name: "AP117-5 Endicott Post" },
                    { hex: "#B4D2C8", name: "AP117-6 Maine Gray " },
                    { hex: "#8EBAB0", name: "AP118-3 River Port" },
                    { hex: "#588779", name: "AP118-4 Slate Crest" },
                    { hex: "#8CB4AA", name: "AP118-5 Harbour Shadow" },
                    { hex: "#ADD1C8", name: "AP118-6 Misty Rain" },
                    { hex: "#18777D", name: "AP161-5 Real Teal" },
                    { hex: "#00868D", name: "AP161-6 Navajo Turquoise" },
                    { hex: "#008088", name: "AP162-1 Sea Balm" },
                    { hex: "#307D7F", name: "AP162-2 Green Gable" },
                    { hex: "#187877", name: "AP162-3 Evening Pool" },
                    { hex: "#008679", name: "AP162-4 Full Peacock" },
                    { hex: "#009589", name: "AP162-5 Lake Superior" },
                    { hex: "#3D7569", name: "AP162-6 Courtyard Gren " },
                    { hex: "#358372", name: "AP163-1 Lush Foliage" },
                    { hex: "#099885", name: "AP163-2 Intense Jade" },
                    { hex: "#269177", name: "AP163-3 Country Club " },
                    { hex: "#149C7C", name: "AP163-4 Fantasy Green " },
                    { hex: "#2E876F", name: "AP163-5 Green Garden" },
                    { hex: "#329D78", name: "AP163-6 Emerald Garden " },
                    { hex: "#277A5A", name: "AP164-1 Inviting Green " },
                    { hex: "#108161", name: "AP164-2 Ultra Green" },
                    { hex: "#287B4E", name: "AP164-3 Lush Green" },
                    { hex: "#358F54", name: "AP164-4 Greenway" },
                    { hex: "#34994F", name: "AP164-5 Arboretum" },
                    { hex: "#376044", name: "AP164-6 Robust Vine" },
                    { hex: "#647856", name: "AP165-1 Dense Shrub" },
                    { hex: "#507445", name: "AP165-2 Bamboo Leaf" },
                    { hex: "#4E9143", name: "AP165-3 Grasslands" },
                    { hex: "#658743", name: "AP165-4 Climbing Vine" },
                    { hex: "#5DA442", name: "AP165-5 Shenanigan" },
                    { hex: "#72AE42", name: "AP165-6 Collen Green" },
                    { hex: "#779841", name: "AP166-1 Greening Spring" },
                    { hex: "#80B93E", name: "AP166-2 Lerechaun" },
                    { hex: "#90C140", name: "AP166-3 Neon Green " },
                    { hex: "#909644", name: "AP166-4 March Green " },
                    { hex: "#9E9A53", name: "AP166-5 Breen " },
                    { hex: "#848955", name: "AP166-6 Bitter Root" },
                    { hex: "#CAC640", name: "AP167-1 Citron Road" },
                    { hex: "#C6C842", name: "AP167-2 Vivid Lime " },
                    { hex: "#BDB137", name: "AP167-3 Citrina" },
                    { hex: "#C6AC38", name: "AP167-4 Teton Gold" },
                    { hex: "#9B8941", name: "AP167-5 Golden Grail" },
                ]
            },
            {
                name: "Cafés",
                tailwind: ["#AC855B", ],
                variants: [
                    { hex: "#EDE8D2", name: "AP26-1 -Almond Chip" },
                    { hex: "#DFDAC1", name: "AP26-2 Natural Almond" },
                    { hex: "#C3B895", name: "AP26-3 Wood Box " },
                    { hex: "#978C65", name: "AP26-4 Crete Barrel" },
                    { hex: "#B7AE8A", name: "AP26-5 Wetherburn Tan" },
                    { hex: "#D9D1B2", name: "AP26-6 Sanded Birch" },
                    { hex: "#F1E9D4", name: "AP27-1 Marble Tan" },
                    { hex: "#E7DBBD", name: "AP27-2 Ramie" },
                    { hex: "#C9B58B", name: "AP27-3 Sapling" },
                    { hex: "#9D865A", name: "AP27-4 Pecan Smell" },
                    { hex: "#C0B28D", name: "AP27-5 Terrace Stone " },
                    { hex: "#D9D4B6", name: "AP27-6 Pebble Walk" },
                    { hex: "#F7EED6", name: "AP28-1 Basic Ivory " },
                    { hex: "#E8DEC3", name: "AP28-2 Roman Column" },
                    { hex: "#CCBC9B", name: "AP28-3 Beige Essence" },
                    { hex: "#A5926C", name: "AP28-4 Grecian Urn" },
                    { hex: "#B6A179", name: "AP28-5 Venetian Tan" },
                    { hex: "#D5C8AB", name: "AP28-6 Background Beige" },
                    { hex: "#FEF5DA", name: "AP29-1 Cream Tint" },
                    { hex: "#EDE1C6", name: "AP29-2 Elemental Beige" },
                    { hex: "#D0BC9A", name: "AP29-3 Stucco Beige " },
                    { hex: "#AC9266", name: "AP29-4 Parisian Brown" },
                    { hex: "#BDA277", name: "AP29-5 Tuscany Hills" },
                    { hex: "#DFCFB0", name: "AP29-6 Savvy Tan" },
                    { hex: "#F2E5CE", name: "AP30-1 Architectural Beige" },
                    { hex: "#EDDCBE", name: "AP30-2 Mushroom Cream" },
                    { hex: "#D5BA92", name: "AP30-3 Golden Shadow" },
                    { hex: "#B28F60", name: "AP30-4 Tan Saddle" },
                    { hex: "#C2A372", name: "AP30-5 Gold Bar" },
                    { hex: "#E2CCAA", name: "AP30-6 Toadstool" },
                    { hex: "#FBF4E3", name: "AP31-1 Artist Canvas" },
                    { hex: "#EAD7B9", name: "AP31-2 Sand Dune" },
                    { hex: "#D3B890", name: "AP31-3 Thatch Roof" },
                    { hex: "#AF8C5D", name: "AP31-4 Saddle Sheen " },
                    { hex: "#C29F6F", name: "AP31-5 Manila" },
                    { hex: "#E2CBA7", name: "AP31-6 Grass Hut" },
                    { hex: "#FBF1DE", name: "AP32-1 Peach Blush" },
                    { hex: "#E8D2B7", name: "AP32-2 Liquid Beige" },
                    { hex: "#CFB18E", name: "AP32-3 Adobe Tan" },
                    { hex: "#AC855B", name: "AP32-4 Mountain Cliff" },
                    { hex: "#BF986E", name: "AP32-5 Wild Stallion" },
                    { hex: "#DEC4A5", name: "AP32-6 Tan Territory" },
                    { hex: "#F5E5CD", name: "AP33-1 Desert View" },
                    { hex: "#E8D4B7", name: "AP33-2 Silk Knot" },
                    { hex: "#CBAE86", name: "AP33-3 Natural Oak" },
                    { hex: "#A17F56", name: "AP33-4 Oak Parquet" },
                    { hex: "#C0A784", name: "AP33-5 Stairstep" },
                    { hex: "#DAC8AD", name: "AP33-6 Tavern Buff" },
                    { hex: "#F0DFCA", name: "AP34-1 Baby Soft " },
                    { hex: "#E8D1B6", name: "AP34-2 Basket Beige" },
                    { hex: "#C9A986", name: "AP34-3 Brushmark" },
                    { hex: "#9E7955", name: "AP34-4 Country Maple" },
                    { hex: "#B59B7B", name: "AP34-5 Tapestry Beige" },
                    { hex: "#D0C0A7", name: "AP34-6 Shaded Porch" },
                    { hex: "#C19B7C", name: "AP35-3 Natural Cedar" },
                    { hex: "#966F51", name: "AP35-4 Cider Brown" },
                    { hex: "#AF957C", name: "AP35-5 Saddle Tan" },
                    { hex: "#CBB6A2", name: "AP35-6 Valley Smoke" },
                    { hex: "#C09075", name: "AP36-3 Rustic Leather" },
                    { hex: "#98694E", name: "AP36-4 Polished Leather" },
                    { hex: "#B6947E", name: "AP36-5 Cliff´s Brow" },
                    { hex: "#D5BBA9", name: "AP36-6 Sunset Light" },
                    { hex: "#FBE7D6", name: "AP37-1 Toe Shoes" },
                    { hex: "#CB9876", name: "AP37-3 Clay Vessel" },
                    { hex: "#9F6B4A", name: "AP37-4 Copper Ball" },
                    { hex: "#BD9678", name: "AP37-5 Wet Moccassin" },
                    { hex: "#D6B9A1", name: "AP37-6 Footprint" },
                    { hex: "#C7927C", name: "AP38-3 Winthrop Brick" },
                    { hex: "#9D6751", name: "AP38-4 Brick House" },
                    { hex: "#BD9380", name: "AP38-5 Carved Bowl" },
                    { hex: "#D1AD9D", name: "AP38-6 Standish Rose" },
                    { hex: "#E7CDC1", name: "AP39-1 Daintyu Rose" },
                    { hex: "#DDB8AA", name: "AP39-2 Praire Dust" },
                    { hex: "#B78778", name: "AP39-3 New Brick " },
                    { hex: "#8D5D4C", name: "AP39-4 Redwood Plank" },
                    { hex: "#B3897B", name: "AP39-5 Mauve Wood" },
                    { hex: "#C7AA9F", name: "AP39-6 Mauve Gray" },
                    { hex: "#DBC4B8", name: "AP40-2 Bradford Beige" },
                    { hex: "#AC9184", name: "AP40-3 Winter Twing" },
                    { hex: "#88695A", name: "AP40-4 Brier Branch" },
                    { hex: "#A18E83", name: "AP40-5 Worn Harness" },
                    { hex: "#C6B6AD", name: "AP40-6 Smokey Taupe" },
                    { hex: "#D5BEB6", name: "AP41-2 Plymouth Notch" },
                    { hex: "#AE8E83", name: "AP41-3 Barrister Brown" },
                    { hex: "#836256", name: "AP41-4 Revival Mahogany" },
                    { hex: "#A58B82", name: "AP41-5 Sloane House Brown" },
                    { hex: "#C7B0A8", name: "AP41-6 Norton Taupe" },
                    { hex: "#EDD8D0", name: "AP42-1 Beige Satin" },
                    { hex: "#AD8B7E", name: "AP42-3 Wainscot Trim" },
                    { hex: "#8A6557", name: "AP42-4 Roxbury Brown" },
                    { hex: "#A58479", name: "AP42-5 Ground Clove" },
                    { hex: "#C4ABA1", name: "AP42-6 Frontier Shadown" },
                    { hex: "#CDBDBA", name: "AP43-2 Weathered Brown" },
                    { hex: "#A38782", name: "AP43-3 Purple Beech" },
                    { hex: "#795C56", name: "AP43-4 Duxbury Wood" },
                    { hex: "#9C8481", name: "AP43-5 Country Junction" },
                    { hex: "#BEA9A5", name: "AP43-6 Teaberry Gray" },
                    { hex: "#A79091", name: "AP44-3 Lavender Gray" },
                    { hex: "#795F5F", name: "AP44-4 Purplestone" },
                    { hex: "#DED1CE", name: "AP45-1 Taupe Too" },
                    { hex: "#CDBEBA", name: "AP45-2 Pale Mauve" },
                    { hex: "#A18D8B", name: "AP45-3 Wood Berry" },
                    { hex: "#735E5B", name: "AP45-4 Dark Chestnut" },
                    { hex: "#9C8E87", name: "AP46-3 Autumn Ashes" },
                    { hex: "#6F5F57", name: "AP46-4 Garden Earth" },
                    { hex: "#6A605A", name: "AP47-4 Bradford Brown" },
                    { hex: "#C2C1BA", name: "AP54-3 Platinum" },
                    { hex: "#949286", name: "AP54-4 Stormy Sky" },
                    { hex: "#DEDBCF", name: "AP55-2 Windmill White" },
                    { hex: "#BDB5A7", name: "AP55-3 Graystone" },
                    { hex: "#8E8372", name: "AP55-4 Rocky Nook" },
                    { hex: "#B3AB9A", name: "AP55-5 Field Stone" },
                    { hex: "#C4B9A2", name: "AP56-3 Curling Bark" },
                    { hex: "#93866D", name: "AP56-4 Firewood" },
                    { hex: "#BAAD94", name: "AP56-5 Shipsgate" },
                    { hex: "#D7CEBA", name: "AP56-6 Foggy Day" },
                    { hex: "#ECE5D4", name: "AP57-2 Quilter´s Thread" },
                    { hex: "#CFC2A8", name: "AP57-3 Bramble Beige" },
                    { hex: "#9C8B6C", name: "AP57-4 Tracking Tan" },
                    { hex: "#BFB093", name: "AP57-5 Farm Fence" },
                    { hex: "#E0D6C0", name: "AP57-6 Gatepost" },
                    { hex: "#D3C690", name: "AP106-3 Basket Straw" },
                    { hex: "#D3C794", name: "AP107-5 Pup Tent" },
                    { hex: "#E7DFB7", name: "AP107-6 Cotton Flannel" },
                    { hex: "#CDB357", name: "AP108-4 Woven Slats" },
                    { hex: "#DDCD8A", name: "AP108-5 Natural Cane" },
                    { hex: "#F0E7B5", name: "AP108-6 Water Chestnut " },
                    { hex: "#C9754D", name: "AP146-4 Firebush" },
                    { hex: "#E8A882", name: "AP146-5 Southwest Stone" },
                    { hex: "#EDA872", name: "AP147-3 Paprika Sprinkle " },
                    { hex: "#D5824B", name: "AP147-4 Sunbaked" },
                    { hex: "#F0B07F", name: "AP147-5 Healthy Glow" },
                    { hex: "#EAAB6F", name: "AP148-3 Caramel Sugar" },
                    { hex: "#D58A4B", name: "AP148-4Hubbard Squash" },
                    { hex: "#F0B77B", name: "AP148-5 Sunshine Tea" },
                    { hex: "#F3D7A9", name: "AP149-2 Sunstraw" },
                    { hex: "#E4B97F", name: "AP149-3 Honeynut" },
                    { hex: "#D4954F", name: "AP149-4 Mansion Gold " },
                    { hex: "#F0C083", name: "AP149-5 Lacquered Maple" },
                    { hex: "#F1D9AB", name: "AP150-2 Fresh Chiffon " },
                    { hex: "#DFC089", name: "AP150-3 Rye" },
                    { hex: "#DAA554", name: "AP150-4 Capitol´s Gold" },
                    { hex: "#FBE4B4", name: "AP150-6 Spoonbread" },
                    { hex: "#FBEDCD", name: "AP151-1 Silent Biss" },
                    { hex: "#F0DCB4", name: "AP151-2 Wheat Dust " },
                    { hex: "#D8BD8B", name: "AP151-3 Dry Wheat" },
                    { hex: "#CBA25B", name: "AP151-4 Harvest Frame" },
                    { hex: "#E9C98F", name: "AP151-5 Ripe Wheat" },
                    { hex: "#F7E3BC", name: "AP151-6 Chaff" },
                    { hex: "#EFDFBB", name: "AP152-2 Classic Silk " },
                    { hex: "#DCC599", name: "AP152-3 Comfy Tan" },
                    { hex: "#BE9B5F", name: "AP152-4 Golden Grain" },
                    { hex: "#E1C490", name: "AP152-5 Straw Stack" },
                    { hex: "#F5E4C1", name: "AP152-6 Warm Toast" },
                    { hex: "#D09532", name: "AP154-1 Golden Wonder" },
                    { hex: "#AB7D3E", name: "AP154-2 Verona Gold" },
                    { hex: "#B6783B", name: "AP154-3 Baroque" },
                    { hex: "#C88145", name: "AP154-4 Harvest Orange " },
                    { hex: "#B07144", name: "AP154-5 Sedona Clay " },
                    { hex: "#A55B34", name: "AP154-6 October Bronze " },
                    { hex: "#92503F", name: "AP155-4 Rockies Red" },
                    { hex: "#944A3F", name: "AP155-5 Robust Red" },
                    { hex: "#83443C", name: "AP155-6 Scarlet Oak" },
                    { hex: "#807443", name: "AP167-6 Woodford " },
                    { hex: "#876B48", name: "AP168-1 Friar Truck " },
                    { hex: "#917045", name: "AP168-2 Baked Gold" },
                    { hex: "#97763F", name: "AP168-3 Spicy Mustard" },
                    { hex: "#786441", name: "AP168-4 Aged Bronze " },
                    { hex: "#565141", name: "AP168-5 Glouchester Brown" },
                    { hex: "#554B3F", name: "AP168-6 Expresso" },
                    { hex: "#7F523C", name: "AP169-1 Field Oak" },
                    { hex: "#744E3F", name: "AP169-2 Red Country" },
                    { hex: "#715347", name: "AP169-3 Red Bliss" },
                    { hex: "#755B43", name: "AP169-4 Bedford" },
                    { hex: "#654D3C", name: "AP169-5 Saddle Brown" },
                    { hex: "#875F3F", name: "AP169-6 Sable Brown  " },
                    { hex: "#76493D", name: "AP170-1 Earthy Red " },
                    { hex: "#774541", name: "AP170-2 Red Bark" },
                    { hex: "#684E43", name: "AP170-3 Newtowne Brown" },
                    { hex: "#673F3D", name: "AP170-4 Winestone" },
                    { hex: "#59413F", name: "AP170-5 Tempest Brown " },
                    { hex: "#534449", name: "AP170-6 Bordeau Brown" },
                ]
            },
        ];
    }
    //paginacion
    async getPaginationProducts(page:number, limit:number,categ_id:number): Promise<any> {
        const skip = (page - 1) * limit;
        try {
            //find and count tiene propiedades especiales para paginacion y condiciones que genial
            //[products, total] es una destructuracion del array de find and count
            const [products, total] = await this.productRepository.findAndCount({
                skip: skip,
                take: limit,
                where: {categ_id: categ_id},
                order: {
                    product_id: "ASC",
                },
            });

            return {
                success: true,
                data: products,
                total: total,
                page: page,
                limit: limit,
                totalpages: Math.ceil(total / limit),
                category: categ_id,
                message: 'Paginados',
            };
        } catch (error) {
            this.handleError(error);
        }

    }
    // get product by id
    async getProductById(product_id: number): Promise<any> {
        try {
            const product = await this.productRepository.findOne({ where: { product_id: product_id } });
            const variants = await this.productRepository.find({ where: { name: product.name, uom_id: In([11, 589, 518]) } });
            // Calcular el iva y agrgar muestras antes de mostrar
            product.list_price = product.list_price * 1.16;
            product.img.push("/assets/colorTester/livingRoom.png", "/assets/colorTester/livingRoom_1.png", "/assets/colorTester/livingRoom_2.png");
            // Calcular el iva y agrgar muestras a las variantes
            const variantsWithIVA = variants.map(v => ({
                ...v,
                list_price: +(Number(v.list_price) * 1.16).toFixed(2),
                img: [...v.img, "/assets/colorTester/livingRoom.png", "/assets/colorTester/livingRoom_1.png", "/assets/colorTester/livingRoom_2.png"
                ]
            }));
            if (!product) {
                throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
            }

            return {
                success: true,
                data: product,
                variants: variantsWithIVA,
                message: 'Product retrieved successfully',
            };
        } catch (error) {
            this.handleError(error);
        }
    }
    async getProductByCateg(categ_id: number): Promise<any> {
        try {
            const product = await this.productRepository.find({ where: { categ_id: categ_id } });
            if (!product) {
                throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
            }

            return {
                success: true,
                data: product,
                message: 'Product retrieved successfully',
            };
        } catch (error) {
            this.handleError(error);
        }
    }

    // update product by id
    async updateProduct(product_id: number, updateData: any): Promise<any> {
        try {
            const product = await this.productRepository.findOne({ where: { product_id: product_id } });
            if (!product) {
                throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
            }

            if (!updateData.name) {
                throw new HttpException('Product name is required', HttpStatus.BAD_REQUEST);
            }

            if (!updateData.list_price) {
                throw new HttpException('Product list_price is required', HttpStatus.BAD_REQUEST
                );
            }

            if (!updateData.default_code) {
                throw new HttpException('Product default_code is required', HttpStatus.BAD_REQUEST);
            }

            if (!updateData.barcode) {
                throw new HttpException('Product barcode is required', HttpStatus.BAD_REQUEST);
            }

            await this.productRepository.update({ product_id: product_id }, updateData);

            const updatedProduct = await this.productRepository.findOne({ where: { product_id: product_id } });

            return {
                success: true,
                data: updatedProduct,
                message: 'Product updated successfully',
            };
        } catch (error) {
            return {
                success: false,
                message: error.message,
            }
        }
    }

    private handleError(error: any) {
        if (error.response) {
            throw new HttpException(error.response.data, error.response.status);
        } else if (error.request) {
            throw new HttpException('No response from external API', HttpStatus.GATEWAY_TIMEOUT);
        } else {
            throw new HttpException('Error setting up request', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
