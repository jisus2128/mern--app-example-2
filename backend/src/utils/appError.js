class AppError extends Error{
    constructor(messsage,estatusCode){
        super(messange);
        this .estatusCode = statusCode;
        this.isOperational = true;
    }
}

export default AppError;