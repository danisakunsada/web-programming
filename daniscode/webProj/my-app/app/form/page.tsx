function FormPage() {
    return (
        <div className="h-screen">
            <div className="mt-5">
                <h1 className="text-center text-4xl">ลงทะเบียนเข้าสู่ระบบ</h1>
                <br></br>
                <p className="text-center">กรุณากรอกข้อมูลของคุณ</p>
            </div>
            <br></br>

            <div>
                <form className="w-96 space-y-4">
                    <h2>กรุณาระบุ E-mail</h2>
                    <input type="text" placeholder="Type here" className="input" />
                    <h2>กรุณาใส่รหัสผ่าน</h2>
                    <input type="text" placeholder="Type here" className="input" />


                </form>
            </div> 
            <div></div>
        </div>
    );
}

export default FormPage;