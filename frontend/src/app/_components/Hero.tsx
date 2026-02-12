import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link"; // Importe o Link para navegação otimizada


export function Hero(){
    return(
        <section className="bg-[#FFF8DC] text-black relative overflow-hidden">
            <div className="container mx-auto">
                <article className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
                    <div className="space-y-6 ">
                        <h1 className="text-3xl md:text-4xl font-bold py-6">
                            Sejam Bem-vindos!
                        </h1>
                        <p>
                            AKIDOLADO é um site que Conecta você ao melhor do comércio local, com praticidade e valorização da sua comunidade!
                        </p> 
                        <div>
                            <Link href="/cadastro">
                                <Button><h1>Cadastrar</h1> </Button>
                            </Link>
                        </div>
                    </div>
                    <div>
                        <Image
                            src="/akidoladologo.png"
                            alt="Foto logo"
                            width={600} 
                            height={600}                
                        />
                    </div>
                </article>
            </div>
        </section>
    )
}