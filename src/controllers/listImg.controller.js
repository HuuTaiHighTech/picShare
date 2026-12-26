import listImgService from "../services/listImg.service.js";
const reponseSuccess = (data = null, message = 'ok', statusCode = 200) => {
    return {
        status: 'success',
        statusCode: statusCode,
        message: message,
        data: data
    }

}

const listImgContronller = {
    listImg: (req, res, next) => {
        // gọi service

       
            const result = listImgService.listImg();
            const resData = reponseSuccess(result, "API run ok")
            res.status(resData.statusCode).json(resData);
            // res.json({
            //     data: resData,
            // });
        
    }

}
const imgNameController = {
    imgName: (req, res, next) => {
        console.log("req query", req.query)
        req.query()
        
    }
}
export default listImgContronller