import "./newsletter.scss";

const Newsletter = () => {
    return (
        <section className="newsletter">
            <div className="newsletter__content">
                <h2 className="newsletter__title">Inscreva-se na nossa newsletter</h2>
                <p className="newsletter__description">
                    Assine a nossa newsletter e receba as novidades e conteúdos exclusivos da Econverse.
                </p>
            </div>

            <form className="newsletter__form" role="form">
                <div className="newsletter__fields">
                    <input
                        className="newsletter__input"
                        type="text"
                        placeholder="Digite seu nome"
                    />
                    <input
                        className="newsletter__input"
                        type="email"
                        placeholder="Digite seu e-mail"
                    />
                    <button className="newsletter__button" type="submit">
                        Inscrever
                    </button>
                </div>

                <label className="newsletter__checkbox">
                    <input type="checkbox" />
                    Aceito os termos e condições
                </label>
            </form>
        </section>
    )
}

export default Newsletter;  