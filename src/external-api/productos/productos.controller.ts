import { Body, Controller, Get, Headers, HttpException, HttpStatus, Param, Put } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { Query } from '@nestjs/common';
@Controller('products')
export class ProductosController {
    constructor(private readonly externalApiService: ProductosService) { }

    @Get()
    async getProducts(@Headers('Authorization') authHeader: string): Promise<any> {
        // Extraer el token Bearer del encabezado
        const token = authHeader ? authHeader.split(' ')[1] : null;
        if (!token) {
            throw new HttpException('Token is missing', HttpStatus.UNAUTHORIZED);
        }

        return this.externalApiService.getProducts(token);
    }
    @Get('search')
    async searchProducts(@Query('query') query: string): Promise<any> {
        if (!query) {
            throw new HttpException('No hay query', HttpStatus.BAD_REQUEST);
        }

        try {
            const products = await this.externalApiService.searchProductsDB();
            const filteredProducts = products.filter((product: any) => product.name.toLowerCase().includes(query.toLowerCase()));
            filteredProducts.forEach((product: any) => {
                product.img.push("/assets/colorTester/livingRoom.png", "/assets/colorTester/livingRoom_1.png", "/assets/colorTester/livingRoom_2.png");
            });
            return filteredProducts;
        } catch (error) {
            console.error("Error al buscar:", error);
            throw new HttpException('Internal Server Error', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    
    @Get('PaginationProducts')
    async getpagination(@Query("page") page: number = 1 , @Query("limit") limit:number=10, @Query('categ_id') categ_id: number): Promise<any> 
    {
        return this.externalApiService.getPaginationProducts(page, limit, categ_id);  
    }


    @Get('searchCategories')
    async searchCategories(@Query('query') query: string): Promise<any> {
        if (!query) {
            throw new HttpException('No hay query', HttpStatus.BAD_REQUEST);
        }

        try {
            const productsCategories = await this.externalApiService.SearchCategoriesDB();
            const filteredProducts = productsCategories.filter((product: any) =>
                product.name.includes((query.toUpperCase()))
            );

            return filteredProducts;
        } catch (error) {
            console.error("Error al buscar:", error);
    
            throw new HttpException('Internal Server Error', HttpStatus.INTERNAL_SERVER_ERROR);
           
        }

    }

    @Get('Colors')
    async getProductByUom(): Promise<any> {
        return this.externalApiService.getColors();
    }

    @Get('all')
    async getAllProducts(@Headers('Authorization') authHeader: string): Promise<any> {
        const token = authHeader ? authHeader.split(' ')[1] : null;
        if (!token) {
            throw new HttpException('Token is missing', HttpStatus.UNAUTHORIZED);
        }

        return this.externalApiService.getAllProductsOdoo(token);
    }

    @Get('all-db')
    async getAllProductsDB(): Promise<any> {
        return this.externalApiService.getAllProductsDB();
    }
    @Get('all-cat')
    async getAllCategoriesDB(): Promise<any> {
        return this.externalApiService.getAllCategoriesDB();
    }
    @Get(':product_id')
    async getProductById(@Param('product_id') product_id: number): Promise<any> {
        return this.externalApiService.getProductById(product_id);
    }
    @Get('categ/:categ_id')
    async getProductByCateg(@Param('categ_id') categ_id: number): Promise<any> {
        return this.externalApiService.getProductByCateg(categ_id);
    }

    @Put(':product_id')
    async updateProduct(@Param('product_id') product_id: number, @Body() updateData: string): Promise<any> {
        return this.externalApiService.updateProduct(product_id, updateData);
    }

    @Get('tag/:tag')
    async getProductByTag(@Param('tag') tag: string): Promise<any> {
        return this.externalApiService.getProductByTag(tag);
    }

    @Get('temp/:product_id')
    async getProductTempora(@Headers('Authorization') authHeader: string,@Param('product_id') product_id: number): Promise<any> {
        const token = authHeader ? authHeader.split(' ')[1] : null;
        return this.externalApiService.temp(product_id,token);   

    }

}
