import { Injectable } from "@angular/core";
import { Iproduct } from "../models/Iproduct";
import { Observable, of, Subject } from "rxjs";
import { Ires } from "../models/Iproduct";

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    private editObjSub$: Subject<Iproduct> = new Subject<Iproduct>();
    editObjects: Observable<Iproduct> = this.editObjSub$.asObservable()

    prodArr: Array<Iproduct> = [

        {
            serviceId: "SP401",
            serviceName: "Resume Writing",
            provider: "Career Experts",
            price: 1499,
            imageUrl: "https://picsum.photos/id/20/600/400"
        },
        {
            serviceId: "SP402",
            serviceName: "Logo Design",
            provider: "Creative Studio",
            price: 2499,
            imageUrl: "https://picsum.photos/id/30/600/400"
        },
        {
            serviceId: "SP403",
            serviceName: "Website Development",
            provider: "Web Masters",
            price: 19999,
            imageUrl: "https://picsum.photos/id/50/600/400"
        },
        {
            serviceId: "SP404",
            serviceName: "SEO Service",
            provider: "Rank First",
            price: 7999,
            imageUrl: "https://picsum.photos/id/70/600/400"
        },
        {
            serviceId: "SP405",
            serviceName: "Social Media Management",
            provider: "Digital Boost",
            price: 5999,
            imageUrl: "https://picsum.photos/id/90/600/400"
        },
        {
            serviceId: "SP406",
            serviceName: "Content Writing",
            provider: "Content Hub",
            price: 2999,
            imageUrl: "https://picsum.photos/id/100/600/400"
        },
        {
            serviceId: "SP407",
            serviceName: "Video Editing",
            provider: "Edit Pro",
            price: 4499,
            imageUrl: "https://picsum.photos/id/120/600/400"
        },
        {
            serviceId: "SP408",
            serviceName: "UI/UX Design",
            provider: "Design Lab",
            price: 8999,
            imageUrl: "https://picsum.photos/id/140/600/400"
        }
    ];

    fetchAllProducts(): Observable<Iproduct[]> {
        return of(this.prodArr)
    }
    createNewProduct(newObj: Iproduct): Observable<Ires<Iproduct>> {
        this.prodArr.unshift(newObj)
        return of({
            msg: `The Product with id ${newObj.serviceId}is created successfully...!!!`,
            data: newObj
        })
    }
    editproductObj(editobj: Iproduct) {
        this.editObjSub$.next(editobj)
    }
    updatedObj(updatedObj: Iproduct) {
        let GETINDEX = this.prodArr.findIndex((p) => p.serviceId === updatedObj.serviceId)
        this.prodArr[GETINDEX] = updatedObj
        return of({

            msg: `The product with id ${updatedObj.serviceId}is updated successfully...!!!`,
            data: updatedObj

        })
    }
    removeProduct(removedId:string){
        let GETINDEX=this.prodArr.findIndex((p)=>p.serviceId===removedId)
        let arr= this.prodArr.splice(GETINDEX,1)
        return of ({
            msg:`The Product with id ${removedId} is removed successfully...!!`,
            data: arr[0]
        }
        )
    }
}