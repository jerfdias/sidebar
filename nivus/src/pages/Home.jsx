import { Link } from "react-router-dom";
import "../App.css";

import {
    Car,
    SquareX,
    ChartNoAxesColumn,
    RulerDimensionLine 
} from "lucide-react";

function Home() {

    const sidebar = [
        {
            nome: "Folgas",
            caminho: "/folgas",
            icone: RulerDimensionLine
        },
        {
            nome: "Defeitos",
            caminho: "/defeitos",
            icone: SquareX 
        },
        {
            nome: "Desempenho",
            caminho: "/desempenho",
            icone: ChartNoAxesColumn
        },
        {
            nome: "Carros",
            caminho: "/carros",
            icone: Car
        }
    ];

    return (
        <div className="principal">

            <h1></h1>

            <div className="header">
                <header className="headerCoontent">
                    

                </header>
            </div>

            <section className="sidebar">

                {sidebar.map((item) => {

                    const Icone = item.icone;

                    return (
                        <Link className="links"
                            key={item.nome}
                            to={item.caminho}
                        >
                            <Icone size={22} />

                            <span>{item.nome}</span>
                        </Link>
                    );

                })}

            </section>

        </div>
    );
}

export default Home;