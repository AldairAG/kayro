package com.kayro.domain.financiero.paquetes.enums;

public enum TipoPaquete {

    TIPO0("Tipo 0", 0, 0),
    TIPO1("Tipo 1", 300, 300),
    TIPO2("Tipo 2", 700, 700),
    TIPO3("Tipo 3", 1200, 1200),
    TIPO4("Tipo 3", 3000, 3000),
    TIPO5("Tipo 3", 10000, 10000),
    TIPO6("Tipo 3", 30000, 30000);


    private String nombre;

    private Integer costo;

    private Integer valor;

    private TipoPaquete(String nombre, Integer costo, Integer valor) {
        this.nombre = nombre;
        this.costo = costo;
        this.valor = valor;
    }

    public String getNombre() {
        return nombre;
    }

    public Integer getCosto() {
        return costo;
    }

    public Integer getValor() {
        return valor;
    }
}
